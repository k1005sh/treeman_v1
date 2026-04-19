import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure directories exist
const dataDir = path.join(process.cwd(), 'data');
const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
const contentFilePath = path.join(dataDir, 'content.json');

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

async function startServer() {
  const app = express();
  const port = 3000;

  app.use(express.json());
  
  // Serve uploaded files statically
  app.use('/uploads', express.static(uploadsDir));

  // Configure Multer for local storage
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
      const fileExt = file.originalname.split('.').pop();
      cb(null, `${Date.now()}.${fileExt}`);
    }
  });

  const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
  });

  // API Route for Image Upload
  app.post('/api/upload', upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }
      
      const fileName = req.file.filename;
      const downloadURL = `/uploads/${fileName}`;
      
      console.log('Upload successful! URL:', downloadURL);
      res.json({ url: downloadURL });
    } catch (error: any) {
      console.error('--- UPLOAD ERROR ---');
      console.error('Message:', error.message);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  });

  // API Route for Site Content
  app.get('/api/content', (req, res) => {
    try {
      if (fs.existsSync(contentFilePath)) {
        const content = fs.readFileSync(contentFilePath, 'utf-8');
        res.json(JSON.parse(content));
      } else {
        res.json({}); // Return empty if no content yet
      }
    } catch (error: any) {
      res.status(500).json({ error: 'Failed to read content' });
    }
  });

  app.post('/api/content', (req, res) => {
    try {
      const content = req.body;
      fs.writeFileSync(contentFilePath, JSON.stringify(content, null, 2));
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: 'Failed to save content' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${port}`);
  });
}

startServer();
