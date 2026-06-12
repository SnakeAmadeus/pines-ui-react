import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import './PinesUIMonacoEditor.scss';

const MONACO_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.39.0/min';

// The "blackboard" theme colors used by the original Pines element.
const BLACKBOARD_THEME = {
  base: 'vs-dark',
  inherit: true,
  rules: [
    { background: '0C1021', token: '' },
    { foreground: 'aeaeae', token: 'comment' },
    { foreground: 'd8fa3c', token: 'constant' },
    { foreground: 'ff6400', token: 'entity' },
    { foreground: 'fbde2d', token: 'keyword' },
    { foreground: 'fbde2d', token: 'storage' },
    { foreground: '61ce3c', token: 'string' },
    { foreground: '61ce3c', token: 'meta.verbatim' },
    { foreground: '8da6ce', token: 'support' },
    { foreground: '7f90aa', token: 'meta.tag' },
    { foreground: '7f90aa', token: 'meta.tag entity' },
    { foreground: 'ffffff', token: 'entity.name.section' },
  ],
  colors: {
    'editor.foreground': '#F8F8F8',
    'editor.background': '#0C1021',
    'editor.selectionBackground': '#253B76',
    'editor.lineHighlightBackground': '#FFFFFF0F',
    'editorCursor.foreground': '#FFFFFFA6',
    'editorWhitespace.foreground': '#FFFFFF40',
  },
};

declare global {
  interface Window {
    require?: any;
    monaco?: any;
    MonacoEnvironment?: any;
    _amdLoaderGlobal?: unknown;
  }
}

let monacoPromise: Promise<any> | null = null;

/** Loads monaco from the CDN once, shared by all editor instances. */
function loadMonaco(): Promise<any> {
  if (monacoPromise) return monacoPromise;
  monacoPromise = new Promise((resolve) => {
    const boot = () => {
      window.require.config({ paths: { vs: `${MONACO_CDN}/vs` } });
      const proxy = URL.createObjectURL(
        new Blob(
          [
            `self.MonacoEnvironment = { baseUrl: '${MONACO_CDN}' }; importScripts('${MONACO_CDN}/vs/base/worker/workerMain.min.js');`,
          ],
          { type: 'text/javascript' },
        ),
      );
      window.MonacoEnvironment = { getWorkerUrl: () => proxy };
      window.require(['vs/editor/editor.main'], () => {
        window.monaco.editor.defineTheme('blackboard', BLACKBOARD_THEME);
        resolve(window.monaco);
      });
    };

    if (typeof window._amdLoaderGlobal !== 'undefined') {
      boot();
      return;
    }
    const script = document.createElement('script');
    script.src = `${MONACO_CDN}/vs/loader.min.js`;
    script.onload = boot;
    document.head.appendChild(script);
  });
  return monacoPromise;
}

export interface MonacoEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  defaultValue?: string;
  language?: string;
  onChange?: (value: string) => void;
  fontSize?: number;
  placeholder?: string;
  /** Monaco theme name; 'blackboard' (the Pines theme) is pre-registered. */
  theme?: string;
}

export function MonacoEditor({
  defaultValue = '',
  language = 'html',
  onChange,
  fontSize = 15,
  placeholder = 'Start typing here',
  theme = 'blackboard',
  className,
  ...rest
}: MonacoEditorProps) {
  const [loading, setLoading] = useState(true);
  const [empty, setEmpty] = useState(defaultValue === '');
  const hostRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    let disposed = false;
    loadMonaco().then((monaco) => {
      if (disposed || !hostRef.current) return;
      const editor = monaco.editor.create(hostRef.current, {
        value: defaultValue,
        theme,
        fontSize,
        lineNumbersMinChars: 3,
        automaticLayout: true,
        language,
      });
      editorRef.current = editor;
      editor.onDidChangeModelContent(() => {
        const value = editor.getValue();
        setEmpty(value === '');
        onChange?.(value);
      });
      setLoading(false);
    });
    return () => {
      disposed = true;
      editorRef.current?.dispose();
      editorRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, theme, fontSize]);

  return (
    <div className={cx('pines-monaco', className)} {...rest}>
      {loading && (
        <div className="pines-monaco__loader">
          <svg className="pines-monaco__spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="pines-monaco__spinner-track" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
            <path
              className="pines-monaco__spinner-head"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
      )}
      <div className="pines-monaco__editor-wrap" style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <div ref={hostRef} className="pines-monaco__editor" />
        {empty && !loading && (
          <div
            className="pines-monaco__placeholder"
            style={{ fontSize }}
            onClick={() => editorRef.current?.focus()}
          >
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}
