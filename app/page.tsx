import { Lookbook } from "@/components/Lookbook";
import { PageFrame } from "@/components/PageFrame";
import { Portada } from "@/components/Portada";
import { QuienesSomos } from "@/components/QuienesSomos";
import { SaltoDeSeccion } from "@/components/SaltoDeSeccion";

// La prenda del último drop sale de la base en cada visita: cambiar la bandera en la
// base tiene que cambiar lo que se ve, sin redeploy.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    // La nav de la home va superpuesta a la foto, dentro de <Intro>: por eso el marco
    // entra en modo overlay y solo agrega el footer.
    <PageFrame nav="overlay">
      {/* No dibuja nada: engancha el salto entre el hero y Last Drop. Solo acá, que es la
          única página con hero. */}
      <SaltoDeSeccion />
      {/* El hero y Last Drop van juntos: comparten la capa de fondo y el degradado que
          cruza el borde entre los dos. Ver Portada.tsx. */}
      <Portada />
      <QuienesSomos />
      <Lookbook />
    </PageFrame>
  );
}
