
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Typography, TextField, Button, Box, Grid, Card, CardContent, CardMedia } from '@mui/material';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [travels, setTravels] = useState([]);
  const [travelData, setTravelData] = useState({
    title: '',
    description: '',
    location: '',
    cost: '',
    image: '',
    rating: {
      safety: 0,
      transportation: 0,
      crowd: 0,
      vegetation: 0
    }
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/travels')
      .then(res => setTravels(res.data))
      .catch(err => console.error(err));
  }, []);

  const register = async () => {
    try {
      await axios.post('http://localhost:5000/api/users/register', { username, password });
      alert('Пользователь зарегистрирован');
    } catch (err) {
      alert('Ошибка регистрации');
    }
  };

  const submitTravel = async () => {
    try {
      await axios.post('http://localhost:5000/api/travels', travelData);
      alert('Путешествие добавлено!');
    } catch (err) {
      alert('Ошибка при добавлении путешествия');
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h3" gutterBottom>Дневник путешествий</Typography>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5">Регистрация</Typography>
        <TextField fullWidth label="Имя пользователя" margin="normal" value={username} onChange={e => setUsername(e.target.value)} />
        <TextField fullWidth type="password" label="Пароль" margin="normal" value={password} onChange={e => setPassword(e.target.value)} />
        <Button variant="contained" color="primary" onClick={register}>Зарегистрироваться</Button>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h5">Добавить путешествие</Typography>
        <TextField fullWidth label="Название" margin="normal" value={travelData.title} onChange={e => setTravelData({...travelData, title: e.target.value})} />
        <TextField fullWidth label="Описание" margin="normal" value={travelData.description} onChange={e => setTravelData({...travelData, description: e.target.value})} />
        <TextField fullWidth label="Местоположение" margin="normal" value={travelData.location} onChange={e => setTravelData({...travelData, location: e.target.value})} />
        <TextField fullWidth type="number" label="Стоимость" margin="normal" value={travelData.cost} onChange={e => setTravelData({...travelData, cost: e.target.value})} />
        <TextField fullWidth label="URL изображения" margin="normal" value={travelData.image} onChange={e => setTravelData({...travelData, image: e.target.value})} />

        <Grid container spacing={2} sx={{ mt: 2 }}>
          {["safety", "transportation", "crowd", "vegetation"].map((key) => (
            <Grid item xs={6} key={key}>
              <TextField
                fullWidth
                label={{
                  safety: "Безопасность",
                  transportation: "Транспорт",
                  crowd: "Населенность",
                  vegetation: "Растительность"
                }[key]}
                type="number"
                inputProps={{ min: 0, max: 5 }}
                value={travelData.rating[key]}
                onChange={e =>
                  setTravelData({
                    ...travelData,
                    rating: { ...travelData.rating, [key]: e.target.value }
                  })
                }
              />
            </Grid>
          ))}
        </Grid>

        <Button variant="contained" sx={{ mt: 2 }} onClick={submitTravel}>Добавить</Button>
      </Box>

      <Typography variant="h5" gutterBottom>Путешествия</Typography>
      <Grid container spacing={3}>
        {travels.map((t, idx) => (
          <Grid item xs={12} md={6} key={idx}>
            <Card>
              {t.image && <CardMedia component="img" height="200" image={t.image} alt={t.title} />}
              <CardContent>
                <Typography variant="h6">{t.title}</Typography>
                <Typography>{t.description}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Местоположение: {t.location} | Стоимость: {t.cost}
                </Typography>
                <Typography variant="body2">
                  Безопасность: {t.rating?.safety} | Транспорт: {t.rating?.transportation} | Населенность: {t.rating?.crowd} | Растительность: {t.rating?.vegetation}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default App;
