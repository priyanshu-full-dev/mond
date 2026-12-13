import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import { fileURLToPath } from "url";
import obfuscatorPlugin from "vite-plugin-javascript-obfuscator";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const obfuscate = (str) => {
  if (!str) return "";
  return Buffer.from(str).toString('base64').split("").reverse().join("");
};

export default ({ mode }) => {
  // Load environment variables
  // eslint-disable-next-line no-undef
  const env = loadEnv(mode, process.cwd(), ""); // load all vars

  const obfEnv = {
    VITE_ENCRYPT_KEY: obfuscate(env.VITE_ENCRYPT_KEY),
    VITE_LOCALSTORAGE_KEY: obfuscate(env.VITE_LOCALSTORAGE_KEY),
    VITE_API_STORAGE: obfuscate(env.VITE_API_STORAGE)
  };

  return defineConfig({
    define: {
      __OBFUSCATED_ENV__: JSON.stringify(obfEnv)
    },
    plugins: [
      react(),
      obfuscatorPlugin({
        include: [/\.jsx?$/, /\.js?$/, /\.ts?$/, /\.tsx?$/],
        exclude: [/node_modules/, /CommonModal\.jsx/, /CustomPagination\.jsx/, /App\.jsx/],
        apply: 'build',
        debugger: false,
        options: {
          compact: true,
          controlFlowFlattening: false,
          controlFlowFlatteningThreshold: 0.5,
          deadCodeInjection: false,
          deadCodeInjectionThreshold: 0.2,
          debugProtection: false,
          debugProtectionInterval: 4000,
          disableConsoleOutput: false,
          identifierNamesGenerator: 'hexadecimal',
          log: true,
          numbersToExpressions: false,
          renameGlobals: false,
          selfDefending: false,
          simplify: false,
          splitStrings: false,
          splitStringsChunkLength: 10,
          stringArray: false,
          stringArrayCallsTransform: false,
          stringArrayEncoding: [],
          stringArrayIndexShift: false,
          stringArrayRotate: false,
          stringArrayShuffle: false,
          stringArrayWrappersCount: 1,
          stringArrayWrappersChainedCalls: true,
          stringArrayWrappersParametersMaxCount: 2,
          stringArrayWrappersType: 'variable',
          transformObjectKeys: false,
          ignoreImports: true,
          sourceMap: false,
          sourceMapMode: 'separate'
        }
      })
    ],
    base: "/",
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    server: {
      port: Number(env.VITE_PORT) || 3000,
      strictPort: true,
      host: '0.0.0.0',
    },
    preview: {
      port: 3000,
      strictPort: true,
      host: '0.0.0.0',
    },
    esbuild: {
      drop: mode === "production" ? ["console", "debugger"] : [],
    },
    build: {
      sourcemap: false,
      chunkSizeWarningLimit: 1600,
    }
  })
}