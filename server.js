const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;  // Porta padrão

// Diretório de uploads no caminho local especificado
const uploadDirectory = 'C:/intranet/uploads';

// Verifica se o diretório de uploads existe, se não, cria
if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
  console.log(`Diretório de uploads criado: ${uploadDirectory}`);
}

// Configuração do Multer para armazenar arquivos diretamente no diretório `C:/intranet/uploads/`
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);  // Salva os arquivos no diretório "C:/intranet/uploads/"
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);  // Mantém o nome original do arquivo
  }
});

const upload = multer({ storage: storage });

// Rota para o upload de arquivos
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('Nenhum arquivo foi enviado.');
  }

  const fileName = req.file.originalname;
  const filePath = path.join(uploadDirectory, fileName); // Caminho completo do arquivo salvo

  console.log(`Arquivo ${fileName} enviado com sucesso para o diretório local: ${filePath}`);
  res.send(`Arquivo enviado com sucesso! Nome: ${fileName}, Salvo em: ${filePath}`);
});

// Rota principal para servir a página HTML com o formulário de upload
app.get('/', (req, res) => {
  // Servindo o arquivo HTML com a navbar
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Inicia o servidor no IP padrão (127.0.0.1) e porta 3000
app.listen(PORT, '127.0.0.1', () => {
  console.log(`Servidor rodando em http://127.0.0.1:${PORT}`);
});
