import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type HTMLAttributes,
  type Ref,
} from 'react';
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

/**
 * The official monacoEditorAddLoaderScriptToHead, plus boot: loads monaco
 * from the CDN once, shared by all editor instances on the page.
 */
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

/** Methods callable through the component ref. */
export interface MonacoEditorHandle {
  /** The official monacoEditorFocus. */
  monacoEditorFocus: () => void;
  /** The official updatePlaceholder: re-evaluates placeholder visibility for a value. */
  updatePlaceholder: (value: string) => void;
  /** The live Monaco editor instance (null until loaded). */
  editor: any | null;
}

export interface MonacoEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** The initial value inside the editor (the official monacoContent). */
  monacoContent?: string;
  /** Syntax highlighting language (the official monacoLanguage). */
  monacoLanguage?: string;
  /** Whether to show a placeholder when the editor is empty. */
  monacoPlaceholder?: boolean;
  /** The placeholder text (the official monacoPlaceholderText). */
  monacoPlaceholderText?: string;
  /** Whether to show the loading indicator until the editor is ready. */
  monacoLoader?: boolean;
  /** Editor font size in px (the official monacoFontSize). */
  monacoFontSize?: number;
  /** Unique element id, for multiple editors on one page (the official monacoId). */
  monacoId?: string;
  /** Called with the Monaco editor instance once created — attach your events here. */
  monacoEditor?: (editor: any) => void;
  onChange?: (value: string) => void;
  /** Monaco theme name; 'blackboard' (the Pines theme) is pre-registered. */
  theme?: string;
  /** Rounds the editor shell with an 8px border radius. */
  roundBorder?: boolean;
  ref?: Ref<MonacoEditorHandle>;
}

/**
 * An embedded Monaco (VS Code) code editor; loads its runtime from a CDN.
 *
 * @example
 * ```tsx
 * const monacoRef = useRef<MonacoEditorHandle>(null);
 *
 * <MonacoEditor
 *   ref={monacoRef}
 *   monacoContent="<div>Hello</div>"
 *   monacoLanguage="html"
 *   monacoPlaceholder
 *   monacoPlaceholderText="Start typing here"
 *   monacoLoader
 *   monacoFontSize={15}
 *   monacoId="my-editor"
 *   onChange={(value) => …}
 *   roundBorder
 * />
 * ```
 */
export function MonacoEditor({
  monacoContent = '',
  monacoLanguage = 'html',
  monacoPlaceholder = true,
  monacoPlaceholderText = 'Start typing here',
  monacoLoader = true,
  monacoFontSize = 15,
  monacoId,
  monacoEditor,
  onChange,
  theme = 'blackboard',
  roundBorder = false,
  ref,
  className,
  ...rest
}: MonacoEditorProps) {
  const autoId = useId();
  const id = monacoId ?? autoId;
  const [loading, setLoading] = useState(true);
  const [empty, setEmpty] = useState(monacoContent === '');
  const hostRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<any>(null);

  useImperativeHandle(
    ref,
    () => ({
      monacoEditorFocus: () => editorRef.current?.focus(),
      updatePlaceholder: (value: string) => setEmpty(value === ''),
      get editor() {
        return editorRef.current;
      },
    }),
    [],
  );

  useEffect(() => {
    let disposed = false;
    loadMonaco().then((monaco) => {
      if (disposed || !hostRef.current) return;
      const editor = monaco.editor.create(hostRef.current, {
        value: monacoContent,
        theme,
        fontSize: monacoFontSize,
        lineNumbersMinChars: 3,
        automaticLayout: true,
        language: monacoLanguage,
      });
      editorRef.current = editor;
      editor.onDidChangeModelContent(() => {
        const value = editor.getValue();
        setEmpty(value === '');
        onChange?.(value);
      });
      monacoEditor?.(editor);
      setLoading(false);
    });
    return () => {
      disposed = true;
      editorRef.current?.dispose();
      editorRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monacoLanguage, theme, monacoFontSize]);

  return (
    <div
      id={id}
      className={cx('pines-monaco', roundBorder && 'pines-monaco--round', className)}
      {...rest}
    >
      {loading && monacoLoader && (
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
        {monacoPlaceholder && empty && !loading && (
          <div
            className="pines-monaco__placeholder"
            style={{ fontSize: monacoFontSize }}
            onClick={() => editorRef.current?.focus()}
          >
            {monacoPlaceholderText}
          </div>
        )}
      </div>
    </div>
  );
}
