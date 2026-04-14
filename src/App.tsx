import { useState } from "react"
import SplashPage from "./pages/splash/splash"
import PhoneSignupPage from "./pages/signup/phone-signup"

type AppScreen = "splash" | "phone-signup"

function App() {
  const [screen, setScreen] = useState<AppScreen>("splash")

  if (screen === "phone-signup") {
    return <PhoneSignupPage onBack={() => setScreen("splash")} />
  }

  return <SplashPage onGoogleContinue={() => setScreen("phone-signup")} />
}

export default App
