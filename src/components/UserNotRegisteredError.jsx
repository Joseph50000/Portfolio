import React from 'react';

const UserNotRegisteredError = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-md w-full p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4">Access Restricted</h1>
        <p className="mb-8">You are not registered to use this application.</p>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;
