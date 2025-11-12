-- Create journals table
CREATE TABLE IF NOT EXISTS journals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create tags table
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT DEFAULT '#6B7280',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, name)
);

-- Create journal_tags junction table
CREATE TABLE IF NOT EXISTS journal_tags (
  journal_id UUID NOT NULL REFERENCES journals(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (journal_id, tag_id)
);

-- Enable RLS on all tables
ALTER TABLE journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_tags ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for journals
CREATE POLICY "Allow users to view their own journals" ON journals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow users to insert their own journals" ON journals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow users to update their own journals" ON journals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Allow users to delete their own journals" ON journals FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for tags
CREATE POLICY "Allow users to view their own tags" ON tags FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Allow users to insert their own tags" ON tags FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow users to update their own tags" ON tags FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Allow users to delete their own tags" ON tags FOR DELETE USING (auth.uid() = user_id);

-- Create RLS policies for journal_tags
CREATE POLICY "Allow users to manage journal_tags for their journals" ON journal_tags FOR ALL 
  USING (EXISTS (SELECT 1 FROM journals WHERE journals.id = journal_tags.journal_id AND journals.user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM journals WHERE journals.id = journal_tags.journal_id AND journals.user_id = auth.uid()));

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS journals_user_id_idx ON journals(user_id);
CREATE INDEX IF NOT EXISTS journals_created_at_idx ON journals(created_at);
CREATE INDEX IF NOT EXISTS tags_user_id_idx ON tags(user_id);
CREATE INDEX IF NOT EXISTS journal_tags_journal_id_idx ON journal_tags(journal_id);
CREATE INDEX IF NOT EXISTS journal_tags_tag_id_idx ON journal_tags(tag_id);
