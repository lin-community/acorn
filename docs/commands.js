// Keep the CLI and library examples in sync with src/compat/compat.lin.
export const formats = {
  acorn:   { type: "Acorn", codecs: ["zstd", "lz4", "brotli", "gzip", "store"] },
  zip:     { type: "Zip", codecs: ["deflate", "store"] },
  tar:     { type: "Tar", codecs: ["store"] },
  "tar.gz":  { type: "TarGz", codecs: ["gzip"] },
  "tar.zst": { type: "TarZst", codecs: ["zstd"] },
  "tar.lz4": { type: "TarLz4", codecs: ["lz4"] },
  "tar.br":  { type: "TarBr", codecs: ["brotli"] },
};

export const codecLabels = {
  zstd: "Zstd", lz4: "LZ4", brotli: "Brotli", gzip: "Gzip", store: "Store", deflate: "Deflate"
};

export function options(state) {
  const spec = formats[state.format];
  const native = state.format === "acorn";
  const zip = state.format === "zip";
  const codec = spec.codecs.includes(state.codec) ? state.codec : spec.codecs[0];
  const level = ["zstd", "brotli", "gzip"].includes(codec) ? +state.level : 0;
  return {
    spec, native, codec, level,
    setCodec: native || (zip && codec === "store"),
    name: "bundle." + state.format,
    solid: native && state.solid,
    recovery: native ? +state.recovery : 0,
    encrypt: native && state.encrypt,
    hide: native && state.encrypt && state.hide,
    limit: state.limit
  };
}

export function commandLines(opts) {
  const flags = [];
  if (opts.setCodec) flags.push("--codec " + opts.codec);
  if (opts.level) flags.push("--level " + opts.level);
  if (opts.solid) flags.push("--solid");
  if (opts.recovery) flags.push("--recovery " + opts.recovery);
  if (opts.encrypt) flags.push("--password-env ACORN_PW");
  if (opts.hide) flags.push("--hide-names");
  const read = [];
  if (opts.encrypt) read.push("--password-env ACORN_PW");
  if (opts.limit) read.push("--max-bytes 64MiB");
  const join = (...words) => words.flat().join(" ");
  const lines = {
    create: join("acorn a", flags, opts.name, "src/"),
    verify: join("acorn t", read, opts.name),
    extract: join("acorn x", read, "-o extracted/", opts.name)
  };
  if (opts.recovery) {
    lines.repair = join("acorn r", opts.name, "-o repaired.acorn") + "\n" +
      join("acorn t", read, "repaired.acorn");
  }
  return lines;
}

export function libraryCode(opts) {
  const fields = [];
  if (opts.setCodec) {
    const name = opts.codec === "lz4" ? "Lz4" : codecLabels[opts.codec];
    fields.push(`codec: .${name}`);
  }
  if (opts.level) fields.push(`level: ${opts.level}`);
  if (opts.solid) fields.push("solid: true");
  if (opts.recovery) fields.push(`recoveryPercent: ${opts.recovery}`);
  if (opts.encrypt) fields.push("password: .Some(password)");
  if (opts.hide) fields.push("hideNames: true");

  const limits = [];
  if (opts.encrypt) limits.push("password: .Some(password)");
  if (opts.limit) {
    limits.push("limits: acorn.ExtractLimits{\n            maxTotalBytes: 67_108_864\n            maxEntryBytes: 67_108_864\n        }");
  }
  const record = (name, values) => values.length
    ? `acorn.${name}{\n        ${values.join("\n        ")}\n    }`
    : `acorn.${name}.Default()`;
  const password = opts.encrypt ? "\n    password: String," : "";
  const format = "." + opts.spec.type;
  const pack = opts.native ? "Pack(files, opts)" : `PackFormat(${format}, files, opts)`;
  const read = opts.native ? "Extract(bytes, opts)" : `ExtractFormat(${format}, bytes, opts)`;
  return `import acorn

fun PackFiles(
    files: List[acorn.ArchiveEntry],${password}
) -> List[U8] ! acorn.AcornError {
    let opts = ${record("PackOptions", fields)}
    acorn.${pack}
}

fun ReadFiles(
    bytes: Slice[U8],${password}
) -> List[acorn.ArchiveEntry] ! acorn.AcornError {
    let opts = ${record("ExtractOptions", limits)}
    acorn.${read}
}` + (opts.recovery ? `

fun Recover(bytes: Slice[U8]) -> List[U8] ! acorn.AcornError {
    let result = try acorn.Repair(bytes)
    .Ok(result.0)
}` : "");
}

// A percentage selects a parity count, not a guaranteed byte overhead.
// Match ChooseShardGeometry in src/recovery/recovery.lin.
export function parity(data, percent) {
  if (!percent) return 0;
  return Math.max(percent >= 2 ? 2 : 1, Math.ceil(data * percent / 100));
}
