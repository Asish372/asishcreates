const { Client } = require('pg');

async function createSettingsTable() {
  const client = new Client({
    connectionString: 'postgresql://postgres:Asishbindhani%401@db.wwnurvqrfcbondihhucg.supabase.co:5432/postgres',
    ssl: { rejectUnauthorized: false }
  });

  try {
    await client.connect();
    console.log('Connected.');

    await client.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
      
      DO $$ BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read access for site_settings') THEN
          CREATE POLICY "Public read access for site_settings" ON site_settings FOR SELECT USING (true);
        END IF;
      END $$;
    `);

    // Insert default settings
    const defaults = [
      ['hero_greeting', 'Building digital products'],
      ['hero_title', 'A creative'],
      ['hero_highlight', 'Developer.'],
      ['hero_description', 'Full Stack Developer at Smiwaa Infosol. Perpetual Builder. I build apps, ship ideas, and watch too much anime.'],
      ['hero_company_name', 'Smiwaa Infosol'],
      ['hero_company_url', 'https://smiwainfosol.com'],
      ['about_title', 'The Story.'],
      ['about_bio_1', 'Asish Bindhani is a Full Stack Developer from Mayurbhanj, Odisha, who builds real products for real problems. I am currently working at Smiwaa Infosol, a place where ideas become live apps.'],
      ['about_bio_2', 'From OTT platforms to real estate websites to bus tracking systems, I have shipped multiple products across diverse domains. I believe in learning by building, and building fast.'],
      ['about_bio_3', 'When not coding, you will find me deep in an anime arc (Attack on Titan is the greatest story ever told), capturing moments through my phone lens (@unspokn.jpg), or discovering my next favorite indie game.'],
      ['status_text', 'Building digital products'],
      ['status_company', 'Smiwaa Infosol'],
      ['now_building', 'ZoomBus'],
      ['now_building_desc', 'A real-time bus tracking application offering live location updates and route management. Currently in heavy development at Smiwaa Infosol.'],
      ['now_goal', 'Ship MVP for ZoomBus and scale the frontend architecture.'],
      ['now_watching', 'Attack on Titan'],
      ['now_watching_desc', 'Rewatching the greatest story ever told. Fight me.'],
      ['now_reading', 'Sci-Fi Novels'],
      ['now_reading_desc', 'Diving into expansive universes and future tech concepts.'],
      ['email', 'work.asishbindhani@gmail.com'],
      ['github', 'https://github.com/Asish372'],
      ['linkedin', 'https://linkedin.com/in/asish372'],
      ['instagram', 'https://instagram.com/unspokn.jpg'],
      ['footer_tagline', 'Curated with intent.'],
    ];

    for (const [key, value] of defaults) {
      await client.query(`INSERT INTO site_settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`, [key, value]);
    }

    console.log('site_settings table created and populated!');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.end();
  }
}

createSettingsTable();
