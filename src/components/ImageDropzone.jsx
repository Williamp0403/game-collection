import { useDropzone } from "react-dropzone";

export function ImageDropzone({ file, setFile, label = "Portada", preview }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
    },
  });

  return (
    <div>
      <h4 className="mb-1">{label}</h4>
      <div
        {...getRootProps()}
        className={`flex items-center justify-center border-2 border-dashed border-slate-700 rounded-lg p-6 min-h-64 text-center cursor-pointer transition ${
          isDragActive ? "bg-slate-800" : "bg-slate-900"
        }`}
      >
        <input {...getInputProps()} />
        {file ? (
          <p className="text-green-400">Archivo seleccionado: {file.name}</p>
        ) : preview ? (
          <img
            src={preview}
            alt="Preview portada"
            className="mx-auto max-h-64 rounded-lg object-cover"
          />
        ) : (
          <p className="text-slate-400">
            Arrastra una portada aquí o haz clic para seleccionar
          </p>
        )}
      </div>
    </div>
  );
}
