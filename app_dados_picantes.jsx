import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const bodyPartsSuave = [
  "Labios",
  "Cuello",
  "Oreja",
  "Espalda",
  "Manos",
  "Hombros",
  "Mejilla",
];

const actionsSuave = [
  "besar lentamente",
  "acariciar",
  "susurrar algo bonito",
  "abrazar",
  "mirar fijamente 10 segundos",
];

const bodyPartsPicante = [
  "Labios",
  "Cuello",
  "Oreja",
  "Espalda baja",
  "Muslos",
  "Cintura",
  "Pecho",
  "Abdomen",
  "Manos",
];

const actionsPicante = [
  "besar con intensidad",
  "acariciar con intención",
  "morder suavemente",
  "susurrar algo provocador",
  "recorrer con las manos",
  "abrazar con firmeza",
];

// Modo MUY PICANTE (solo sugerente, no explícito)
const bodyPartsMuyPicante = [
  "Labios",
  "Cuello",
  "Oreja",
  "Pecho",
  "Pezones",
  "Espalda baja",
  "Glúteos",
  "Muslos internos",
  "Abdomen",
];

const actionsMuyPicante = [
  "besar lentamente y sin prisa",
  "acariciar de forma provocadora",
  "morder muy suave",
  "susurrar algo atrevido",
  "apretar despacio",
  "recorrer con manos y respiración",
  "mantener contacto cercano por 15 segundos",
];

export default function App() {
  const [mode, setMode] = useState("picante");
  const [part, setPart] = useState("?");
  const [action, setAction] = useState("?");

  const rollDice = () => {
    let parts = bodyPartsPicante;
    let actions = actionsPicante;

    if (mode === "suave") {
      parts = bodyPartsSuave;
      actions = actionsSuave;
    }

    if (mode === "muy_picante") {
      parts = bodyPartsMuyPicante;
      actions = actionsMuyPicante;
    }

    setPart(parts[Math.floor(Math.random() * parts.length)]);
    setAction(actions[Math.floor(Math.random() * actions.length)]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-900 to-black p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-2xl">
        <CardContent className="p-6 text-center space-y-6">
          <motion.h1
            className="text-2xl font-bold"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            🎲 Dados Íntimos
          </motion.h1>

          <div className="flex justify-center gap-2">
            <Button variant={mode === "suave" ? "default" : "outline"} onClick={() => setMode("suave")}>
              Suave
            </Button>
            <Button variant={mode === "picante" ? "default" : "outline"} onClick={() => setMode("picante")}>
              Picante
            </Button>
            <Button variant={mode === "muy_picante" ? "default" : "outline"} onClick={() => setMode("muy_picante")}>
              Muy Picante 🔥
            </Button>
          </div>

          <motion.div
            className="text-xl space-y-2"
            key={part + action}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <p><strong>Parte:</strong> {part}</p>
            <p><strong>Acción:</strong> {action}</p>
          </motion.div>

          <Button onClick={rollDice} className="w-full text-lg rounded-xl">
            Lanzar dados 🔥
          </Button>

          <p className="text-sm opacity-70">Solo para parejas adultas ❤️</p>
        </CardContent>
      </Card>
    </div>
  );
}
