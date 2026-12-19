import React from 'react';

const titulos = {
  YA_INSCRIPTO: 'Ya tenés una inscripción',
  YA_PREINSCRIPTO: 'Ya tenés una preinscripción',
};

const SuccessMessage = ({ nombre, apellido, curso, resultado }) => {
  return (
    <div className="flex justify-center mb-4">
      <div className="flex flex-col items-center justify-center border bg-green-200 pb-4 w-full max-w-md rounded-xl mt-10">
        <h2 className="text-2xl font-bold mb-4 mt-5">
          {titulos[resultado] ?? 'Preinscripción recibida'}
        </h2>
        <p className="text-lg text-center">
          <strong>{`${nombre} ${apellido}`}</strong> · <strong>{curso}</strong>
        </p>
      </div>
    </div>
  );
};

export default SuccessMessage;
