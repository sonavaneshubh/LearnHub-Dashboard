-- Create the courses table
CREATE TABLE courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  progress integer NOT NULL DEFAULT 0,
  icon_name text NOT NULL,
  description text,
  category text,
  created_at timestamp DEFAULT now()
);

-- Seed initial data
INSERT INTO courses (title, progress, icon_name, description, category) VALUES
  ('Advanced React Patterns', 72, 'Code2', 'Deep dive into reusable React architectures', 'Frontend'),
  ('Machine Learning Basics', 48, 'Brain', 'Core ML algorithms and workflows', 'AI'),
  ('UI Motion Design', 91, 'Sparkles', 'Modern interface animation principles', 'Design'),
  ('Data Structures', 64, 'Database', 'Efficient algorithms and problem solving', 'Computer Science');
