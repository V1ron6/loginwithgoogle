const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

const CLIENT_ID = 'YOUR_CLIENT_ID_HERE';
const client = new OAuth2Client(CLIENT_ID);

const app = express();
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

const users = []; // in-memory, just for trial

app.post('/auth/google', async (req, res) => {
  try {
    const { idToken } = req.body;
    const ticket = await client.verifyIdToken({ idToken, audience: CLIENT_ID });
    const payload = ticket.getPayload();

    let user = users.find((u) => u.email === payload.email);
    if (!user) {
      user = { id: users.length + 1, email: payload.email, name: payload.name };
      users.push(user);
    }

    const token = jwt.sign({ id: user.id }, 'trial_secret', { expiresIn: '1d' });
    res.cookie('trial_token', token, { httpOnly: true });

    res.status(200).json({ status: 'success', data: { user } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error', data: 'Auth failed' });
  }
});


app.get('/',(req,res)=>{
   res.send("hello")

})


app.listen(4000, () =>{
 console.log('Server running on http://localhost:4000')
});
