// // app.js
// document.getElementById('mailForm').addEventListener('submit', async (e) => {
//   e.preventDefault();

//   const subject = document.getElementById('subject').value.trim();
//   const recipientsRaw = document.getElementById('recipients').value.trim();
//   const body = document.getElementById('body').value;
//   const fileInput = document.getElementById('attachment');

//   // נמענים כמערך
//   const recipients = recipientsRaw.split(',').map(s => s.trim()).filter(Boolean);

//   const formData = new FormData();
//   formData.append('subject', subject);
//   formData.append('body', body);
//   formData.append('recipients', JSON.stringify(recipients));

//   if (fileInput.files.length > 0) {
//     formData.append('file', fileInput.files[0]);
//   }

//   try {
//     const res = await fetch('http://localhost:5000/createDraft', {
//       method: 'POST',
//       body: formData
//     });

//     if (!res.ok) {
//       const txt = await res.text();
//       alert('שגיאה בשרת: ' + txt);
//       return;
//     }

//     const json = await res.json();
//     alert('הנתונים נשלחו בהצלחה — response: ' + JSON.stringify(json));
//   } catch (err) {
//     alert('לא מצליח להגיע לשרת מקומי. ודא/י שה־helper מקומי רץ.\n\n' + err.message);
//     console.error(err);
//   }
// });
// app.js
document.getElementById('mailForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const subject = document.getElementById('subject').value.trim();
  const recipientsRaw = document.getElementById('recipients').value.trim();
  const body = document.getElementById('body').value;
  const bodyEncoded = body.replace(/\n/g, '%0A');

  const fileInput = document.getElementById('attachment');

  // נמענים כמערך
  const recipients = recipientsRaw.split(',').map(s => s.trim()).filter(Boolean);

  const formData = new FormData();
  formData.append('subject', subject);
  formData.append('body', bodyEncoded);
  formData.append('recipients', JSON.stringify(recipients));

  if (fileInput.files.length > 0) {
    formData.append('file', fileInput.files[0]);
  }

  // מחכה חצי שנייה לפני הבקשה, כדי לתת זמן לשרת להתחיל
  setTimeout(async () => {
    try {
      const res = await fetch('http://localhost:5000/createDraft', {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const txt = await res.text();
        console.error('שגיאה בשרת:', txt);
        return;
      }

      const json = await res.json();
      console.log('הבקשה ל-Outlook נשלחה בהצלחה:', json);

      // אפשר להוסיף הודעה לא פולשנית למשתמש במקום alert
      const note = document.createElement('div');
      note.textContent = 'טיוטות נשלחו ל-Outlook, בדוק/י את ה-Outlook שלך.';
      note.style.color = 'green';
      note.style.marginTop = '10px';
      document.body.appendChild(note);

    } catch (err) {
      // כאן נשאיר רק console.warn כדי שהמשתמש לא יקבל חלון קופץ
      console.warn('ייתכן שהשרת המקומי לא היה מוכן, אך Outlook עשוי להיפתח בכל זאת.', err.message);
    }
  }, 500); // חצי שנייה המתנה
});
