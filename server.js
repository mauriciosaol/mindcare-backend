// server.js
// Backend básico para MindCare Global
// Maneja:
//  - /api/request-appointment
//  - /api/register-therapist

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// ========== CONFIGURACIÓN ==========
const PORT = process.env.PORT || 3000;

// WhatsApp del admin (donde quieres recibir notificaciones)
const ADMIN_WHATSAPP = '+525534941996';

// Si luego quieres integrar Twilio, Meta API u otro servicio, se configurará aquí.

// ========== INICIALIZAR APP ==========
const app = express();

app.use(cors());
app.use(bodyParser.json());

// Simulación de "base de datos" en memoria (por ahora)
const appointments = [];
const therapists = [];

// ========== ENDPOINT: Solicitud de cita ==========
app.post('/api/request-appointment', async (req, res) => {
  try {
    const data = req.body;

    if (!data || !data.patientName || !data.patientWhatsapp || !data.therapist) {
      return res.status(400).json({
        success: false,
        message: 'Faltan datos obligatorios de la cita.'
      });
    }

    // Guardar cita en memoria (luego puedes cambiarlo a DB real)
    const appointment = {
      id: Date.now(),
      patientName: data.patientName,
      patientWhatsapp: data.patientWhatsapp,
      date: data.date,
      time: data.time,
      reason: data.reason || '',
      therapist: data.therapist,
      status: 'pending_confirmation',
      createdAt: new Date().toISOString()
    };

    appointments.push(appointment);

    // ========= AQUÍ IRÍA EL ENVÍO REAL DE WHATSAPP =========
    //
    // 1) Mensaje al psicólogo (usando therapist.whatsapp)
    // 2) Mensaje al admin (ADMIN_WHATSAPP)
    //
    // Por ahora solo "simulamos" en consola.
    console.log('==============================');
    console.log('📅 NUEVA SOLICITUD DE CITA');
    console.log('Paciente:', appointment.patientName);
    console.log('WhatsApp paciente:', appointment.patientWhatsapp);
    console.log('Psicólogo:', appointment.therapist.name);
    console.log('WhatsApp psicólogo:', appointment.therapist.whatsapp);
    console.log('Fecha/Hora:', appointment.date, appointment.time);
    console.log('Motivo:', appointment.reason);
    console.log('==============================');
    console.log('Se debería enviar WhatsApp a:', appointment.therapist.whatsapp, 'y al admin:', ADMIN_WHATSAPP);
    console.log('==============================');

    // Respuesta al frontend
    return res.json({
      success: true,
      message: 'Solicitud de cita registrada correctamente.',
      appointmentId: appointment.id
    });
  } catch (err) {
    console.error('❌ Error en /api/request-appointment:', err);
    return res.status(500).json({
      success: false,
      message: 'Error interno al procesar la solicitud de cita.'
    });
  }
});

// ========== ENDPOINT: Registro de psicólogo ==========
app.post('/api/register-therapist', async (req, res) => {
  try {
    const data = req.body;

    if (!data || !data.name || !data.whatsapp || !data.price) {
      return res.status(400).json({
        success: false,
        message: 'Faltan datos obligatorios del psicólogo (nombre, whatsapp, precio).'
      });
    }

    const therapist = {
      id: Date.now(),
      name: data.name,
      whatsapp: data.whatsapp,
      specialty: data.specialty || 'General',
      price: Number(data.price),
      country: data.country || 'No especificado',
      videoPlatform: data.videoPlatform || 'jitsi',
      createdAt: new Date().toISOString()
    };

    therapists.push(therapist);

    // ========= AQUÍ IRÍA EL ENVÍO REAL DE WHATSAPP / EMAIL =========
    console.log('==============================');
    console.log('🧑‍⚕️ NUEVO REGISTRO DE PSICÓLOGO');
    console.log('Nombre:', therapist.name);
    console.log('WhatsApp:', therapist.whatsapp);
    console.log('Especialidad:', therapist.specialty);
    console.log('Precio sesión (USD):', therapist.price);
    console.log('País:', therapist.country);
    console.log('Plataforma video:', therapist.videoPlatform);
    console.log('==============================');
    console.log('Se debería enviar WhatsApp/email al admin:', ADMIN_WHATSAPP);
    console.log('==============================');

    return res.json({
      success: true,
      message: 'Psicólogo registrado correctamente.',
      therapistId: therapist.id
    });
  } catch (err) {
    console.error('❌ Error en /api/register-therapist:', err);
    return res.status(500).json({
      success: false,
      message: 'Error interno al registrar al psicólogo.'
    });
  }
});

// ========== ENDPOINT: Diagnóstico ==========
app.get('/', (req, res) => {
  res.send('✅ Backend de MindCare Global funcionando.');
});

// ========== INICIAR SERVIDOR ==========
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en puerto ${PORT}`);
});