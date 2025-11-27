
const express = require('express');
const multer = require('multer');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const upload = multer({ dest: 'uploads/' });
const cors = require('cors');
app.use(cors());
app.post('/createDraft', upload.single('file'), (req, res) => {
  const { subject, body, recipients } = req.body;

  const recipientsArr = JSON.parse(recipients);

  // נתיב לקובץ המצורף
  const filePath = req.file ? path.resolve(req.file.path) : null;

  recipientsArr.forEach(email => {
  // הוספת גרשיים כפולים סביב body כדי ששורות מרובות יתקבלו
  const bodySafe = body.replace(/"/g, '`"'); // לברוח גרשיים כפולים
  const command = `powershell -ExecutionPolicy Bypass -File "./openOutlook.ps1" "${email}" "${subject}" "${bodySafe}" "${filePath}"`;

  exec(command, (error, stdout, stderr) => {
    if (error) console.error('Error:', error);
  });
});

  res.json({ status: "Draft request sent" });
});

app.listen(5000, () => {
  console.log('Local helper running on port 5000');
});

