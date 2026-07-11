# Supabase Backend Integration Guide

This guide describes how to connect the "Join Us" volunteer form of **The Fourth Paw** website to a Supabase database. This will allow you to store and view all volunteer submissions in real-time from the Supabase dashboard.

---

## Step 1: Create a Supabase Project & Table

1. **Sign Up / Log In**: Go to [supabase.com](https://supabase.com) and log in.
2. **Create Project**: Click **New Project**, select an organization, name your project (e.g., `the-fourth-paw`), and set a secure database password. Choose a hosting region closest to your users.
3. **Open the SQL Editor**: Once the project is initialized, navigate to the **SQL Editor** in the left sidebar.
4. **Create the `volunteers` Table**: Click **New Query**, paste the SQL code below, and click **Run**:

```sql
create table volunteers (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text not null,
  college text not null,
  year_of_study text not null,
  city text not null,
  phone text not null,
  email text not null,
  motivation text not null,
  availability text[] default '{}'::text[],
  category text not null,
  academic_category text not null
);

-- Enable Row Level Security (RLS)
alter table volunteers enable row level security;

-- Create a policy that allows anyone to insert details (needed for public signups)
create policy "Allow public inserts" on volunteers
  for insert
  with check (true);

-- Create a policy that allows only authenticated dashboard users or reading if needed (optional)
-- Note: You can view all submissions securely directly from your Supabase dashboard Table Editor.
```

---

## Step 2: Install Supabase Client

Open your terminal, ensure you are in `/Users/vandit/Downloads/the-fourth-paw`, and install the Supabase JS library:

```bash
npm install @supabase/supabase-js
```

---

## Step 3: Configure Environment Variables

Create a file named `.env` in the root of your project `/Users/vandit/Downloads/the-fourth-paw` (or add to it if it exists) with the following content. Make sure to replace the placeholder values with your actual project keys from your Supabase Dashboard settings (under **Project Settings > API**):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-anon-key...
```

> [!WARNING]
> Keep your keys safe. Do not commit your `.env` file to public Git repositories (the project's `.gitignore` is already configured to ignore `.env` files).

---

## Step 4: Create Supabase Client in Project

Create a new file `src/lib/supabaseClient.ts` to initialize the connection to Supabase.

```typescript
// src/lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials missing. Forms will fail to submit to database.");
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');
```

---

## Step 5: Update the Submission Logic in code

Update `src/App.tsx` (or directly inside `JoinUsTab.tsx` depending on preference) to push data to Supabase when a user joins.

### Option A: Modifying `src/App.tsx`
Since `src/App.tsx` handles the volunteer registration state, you can modify it as follows:

```typescript
// Add this import at the top of src/App.tsx
import { supabase } from './lib/supabaseClient';

// Modify handleRegisterVolunteer to be async and insert data
const handleRegisterVolunteer = async (newReg: VolunteerRegistration) => {
  // 1. First, save locally for instant UI update
  const updatedVolunteers = [newReg, ...recentVolunteers];
  setRecentVolunteers(updatedVolunteers);
  localStorage.setItem('fourth_paw_volunteers', JSON.stringify(updatedVolunteers));

  // 2. Insert into Supabase
  try {
    const { data, error } = await supabase
      .from('volunteers')
      .insert([
        {
          full_name: newReg.fullName,
          college: newReg.college,
          year_of_study: newReg.yearOfStudy,
          city: newReg.city,
          phone: newReg.phone,
          email: newReg.email,
          motivation: newReg.motivation
        }
      ]);

    if (error) {
      console.error('Error saving to Supabase:', error.message);
    } else {
      console.log('Successfully saved to Supabase:', data);
    }
  } catch (err) {
    console.error('Failed to submit to Supabase:', err);
  }
};
```

---

## Step 6: View Submissions

Once users submit the form:
1. Log into your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open your project.
3. Click on the **Table Editor** icon (grid icon on the left navigation panel).
4. Select the `volunteers` table to view all submissions, filter, or export them to CSV.
