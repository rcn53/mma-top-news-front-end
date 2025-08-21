import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AxiosTest = () => {
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Test 1: Publiczne API (żeby sprawdzić czy axios działa)
  const testPublicAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
      setTestData(response.data);
      console.log('Axios działa! Dane:', response.data);
    } catch (err) {
      setError('Błąd: ' + err.message);
      console.error('Błąd axios:', err);
    } finally {
      setLoading(false);
    }
  };

  // Test 2: Twój backend (gdy będzie gotowy)
  const testYourBackend = async () => {
    setLoading(true);
    setError(null);
    try {
      // Zamień URL na adres twojego Spring Boot API
      const response = await axios.get('http://localhost:8080/api/test');
      setTestData(response.data);
      console.log('Backend połączony!', response.data);
    } catch (err) {
      setError('Backend niedostępny: ' + err.message);
      console.error('Błąd backendu:', err);
    } finally {
      setLoading(false);
    }
  };

  // Test POST request
  const testPostRequest = async () => {
    setLoading(true);
    setError(null);
    try {
      const testArticle = {
        title: 'Test artykułu MMA',
        content: 'To jest testowy artykuł o MMA',
        author: 'Test User'
      };
      
      // Publiczne API dla testu POST
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', testArticle);
      setTestData(response.data);
      console.log('POST request działa!', response.data);
    } catch (err) {
      setError('Błąd POST: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Test Axios - MMA Portal</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={testPublicAPI}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Test Publiczne API
        </button>
        
        <button
          onClick={testYourBackend}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Test Twój Backend
        </button>
        
        <button
          onClick={testPostRequest}
          disabled={loading}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Test POST Request
        </button>
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600">Ładowanie...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <strong>Błąd:</strong> {error}
        </div>
      )}

      {testData && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Otrzymane dane:</h3>
          <pre className="bg-gray-800 text-green-400 p-4 rounded overflow-auto">
            {JSON.stringify(testData, null, 2)}
          </pre>
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-800 mb-2">Instrukcje:</h3>
        <ul className="text-blue-700 space-y-1 text-sm">
          <li>1. <strong>Test Publiczne API</strong> - sprawdza czy axios działa</li>
          <li>2. <strong>Test Twój Backend</strong> - testuje połączenie z twoim Spring Boot</li>
          <li>3. <strong>Test POST</strong> - testuje wysyłanie danych</li>
          <li>4. Otwórz konsole przeglądarki (F12) aby zobaczyć logi</li>
        </ul>
      </div>
    </div>
  );
};

export default AxiosTest;