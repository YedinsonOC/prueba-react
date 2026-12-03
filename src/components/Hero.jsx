export default function Hero() {
  // ✅ public/fondo.jpg → "/fondo.jpg"
  return <img src="/favicon.svg" alt="Campus SENA Garzón" />;

  // ❌ Incorrecto: src="/public/fondo.jpg"
}   