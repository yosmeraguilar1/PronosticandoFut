import React, { useState } from 'react';
import { Check, Copy, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isInstalled) {
    return null;
  }

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  const isMobileDevice = isIOS || isAndroid;

  const buttonLabel = compact
    ? 'Instalar'
    : isMobileDevice
    ? 'Instalar App Móvil'
    : 'Instalar en Móvil / PC';

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) setShowGuide(true);
    } else {
      setShowGuide(true);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          compact
            ? 'inline-flex items-center justify-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/15 px-3 min-h-[38px] text-xs font-medium text-sky-300 hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0'
            : 'w-full flex items-center justify-center gap-2 rounded-md border border-sky-500/40 bg-sky-500/10 px-3 min-h-[42px] text-xs font-medium text-sky-300 hover:bg-sky-500/20 hover:border-sky-400 transition-colors whitespace-nowrap'
        }
      >
        <Smartphone className="w-3.5 h-3.5 shrink-0" />
        <span>{buttonLabel}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-app-title"
        >
          <div className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-lg border border-slate-700 bg-[#111827] p-5 sm:p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="w-10 h-1 bg-slate-700 rounded-full mx-auto mb-4 sm:hidden" />
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3
                  id="install-app-title"
                  className="text-base font-semibold text-slate-100"
                >
                  Instalar CuotaBase como App
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Accede en pantalla completa desde tu teléfono (Android / iPhone) o computadora
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Cerrar ventana"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs text-slate-300 leading-relaxed">
              {/* Android */}
              <div className={isAndroid ? 'rounded-md border border-sky-500/40 bg-sky-500/5 p-3.5' : ''}>
                <div className="font-semibold text-slate-100 mb-1.5">
                  Android (Chrome / Edge / Samsung Internet)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>
                    Abre el enlace directo de la app en Chrome en tu teléfono.
                  </li>
                  <li>
                    Toca el menú <span className="font-mono text-slate-200">⋮</span> arriba a la derecha y elige{' '}
                    <span className="text-slate-200 font-medium">Instalar aplicación</span> o{' '}
                    <span className="text-slate-200 font-medium">Añadir a pantalla de inicio</span>.
                  </li>
                </ol>
              </div>

              {/* iPhone / iPad */}
              <div className={`${isIOS ? 'rounded-md border border-sky-500/40 bg-sky-500/5 p-3.5' : 'pt-3 border-t border-slate-800'}`}>
                <div className="font-semibold text-slate-100 mb-1.5">
                  iPhone y iPad (Safari)
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>
                    Abre el enlace directo en <span className="text-slate-200 font-medium">Safari</span>.
                  </li>
                  <li>
                    Toca el icono <span className="text-slate-200 font-medium">Compartir</span> (cuadro con flecha hacia arriba) en la barra de Safari.
                  </li>
                  <li>
                    Desliza hacia abajo y toca <span className="text-slate-200 font-medium">Añadir a pantalla de inicio</span>.
                  </li>
                </ol>
              </div>

              {appUrl && (
                <div className="pt-3 border-t border-slate-800">
                  <div className="text-[11px] font-medium text-slate-300 mb-1.5">
                    Enlace directo para abrir en tu celular o PC:
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={appUrl}
                      aria-label="Enlace de la aplicación"
                      className="flex-1 min-w-0 rounded border border-slate-700 bg-[#0B111A] px-2.5 py-2 font-mono text-[11px] text-slate-300 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleCopyUrl}
                      className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-800 px-3 min-h-[38px] text-xs font-medium text-slate-200 hover:border-sky-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Desktop option */}
              <div className="pt-3 border-t border-slate-800">
                <div className="font-semibold text-slate-100 mb-1">
                  Escritorio (Windows / macOS)
                </div>
                <p className="text-slate-400">
                  En Chrome o Edge de PC, haz clic en el icono de instalar en la barra de direcciones, o ejecuta{' '}
                  <span className="font-mono text-slate-200">iniciar-pc.bat</span> /{' '}
                  <span className="font-mono text-slate-200">iniciar-pc.command</span> si descargaste el proyecto.
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full sm:w-auto rounded-md bg-sky-600 hover:bg-sky-500 px-5 min-h-[44px] text-xs font-medium text-white transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-5 left-3.5 lg:left-5 z-50 flex items-center gap-2 rounded-md border border-amber-500/50 bg-[#111827] px-3.5 py-2 text-xs font-medium text-amber-300 shadow-lg">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Sin conexión · Datos en caché</span>
    </div>
  );
};
