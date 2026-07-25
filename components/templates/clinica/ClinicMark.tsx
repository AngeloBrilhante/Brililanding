/**
 * Marca da Brili adaptada ao template de clínica: versão monocromática, sem o
 * sombreamento/roxo da identidade original. `tone` escolhe o par de cores —
 * "light" (branco + azul claro) para fundos escuros/foto, "dark" (azul-tinta +
 * azul suave) para o header branco. Só o tamanho é controlado por className.
 */
export default function ClinicMark({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const main = tone === "light" ? "#FFFFFF" : "#16293A";
  const accent = tone === "light" ? "#BFE1F2" : "#5E93B4";

  return (
    <svg
      viewBox="0 0 286 295"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Brili"
    >
      {/* B principal + curva inferior — cor sólida */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M31 293.549H71.5C85.4492 291.983 94.2699 284.859 110.5 269.049L280.5 99.5488C287.482 82.0295 286.049 73.0101 276 58.0488L228 11.5488C218.846 3.08773 212.329 0.0685486 196 0.548845H169C153.401 3.26254 146.42 7.42361 136 18.5488L33 122.53V39.5488C35.4757 36.8977 37.5694 36.0454 43 36.0488H83L93.5 46.5488L119 22.0488L103.5 7.04884C99.2054 2.20808 95.8491 0.891234 88.5 0.548845H38C20.5558 3.06422 10.7242 5.20194 0.5 23.5488V279.049C13.2593 290.579 19.941 293.73 31 293.549ZM243 88.5488L71.5 259.049H41.5C34.9028 259.018 33.0617 257.36 33 251.549V168.549L163.5 39.5488L171 36.0488H200.5L205.5 38.0488L243 76.0488V88.5488Z"
        fill={main}
      />
      <path
        d="M118.5 276.049L143.5 249.549L152.5 259.049H202L247 214.549C250.512 206.486 249.777 202.611 247 196.049L222 171.549L247 147.049L276 176.049C288.693 199.974 288.546 212.546 276 233.549L226 282.549C220.106 289.422 215.325 292.182 202 293.549H143.5C134.494 291.578 128.774 286.165 118.5 276.049Z"
        fill={main}
      />
      {/* Dois entalhes internos — acento em azul */}
      <path
        d="M93.4999 192.53V122.53L57.9999 158.53V197.53C57.7676 206.856 59.9999 207.03 62.9999 211.03C65.9999 215.03 84 233.03 84 233.03L108.5 207.03L93.4999 192.53Z"
        fill={accent}
      />
      <path
        d="M155.5 61.0488L133 85.5488L148 102.549V168.549L182.5 132.549V102.549C182.593 91.4482 181.81 87.1066 179 82.5488L155.5 61.0488Z"
        fill={accent}
      />
    </svg>
  );
}
