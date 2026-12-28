import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AppScript, formatForScript } from '../utils/tenglish';

const SCRIPT_STORAGE_KEY = 'vijayagatha_script_v1';

interface ScriptContextValue {
  script: AppScript;
  setScript: (script: AppScript) => void;
  t: (text: string) => string;
}

const ScriptContext = createContext<ScriptContextValue>({
  script: 'telugu',
  setScript: () => {},
  t: (text: string) => text,
});

function applyScriptToDocument(script: AppScript) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.script = script;
  document.documentElement.lang = script === 'tenglish' ? 'en' : 'te';
}

function loadInitialScript(): AppScript {
  try {
    const saved = localStorage.getItem(SCRIPT_STORAGE_KEY);
    const initial: AppScript = saved === 'tenglish' ? 'tenglish' : 'telugu';
    applyScriptToDocument(initial);
    return initial;
  } catch {
    applyScriptToDocument('telugu');
    return 'telugu';
  }
}

export function ScriptProvider({ children }: { children: ReactNode }) {
  const [script, setScriptState] = useState<AppScript>(() => loadInitialScript());

  useEffect(() => {
    applyScriptToDocument(script);
  }, [script]);

  const setScript = useCallback((next: AppScript) => {
    applyScriptToDocument(next);
    setScriptState(next);
    try {
      localStorage.setItem(SCRIPT_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors gracefully
    }
  }, []);

  const t = useCallback((text: string) => formatForScript(text, script), [script]);

  const value = useMemo<ScriptContextValue>(
    () => ({ script, setScript, t }),
    [script, setScript, t]
  );

  return <ScriptContext.Provider value={value}>{children}</ScriptContext.Provider>;
}

export function useScript(): ScriptContextValue {
  return useContext(ScriptContext);
}
