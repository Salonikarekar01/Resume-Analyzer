import React, { useEffect, useState } from 'react';
import Responce1 from './Responce1';
import Responce2 from './Responce2';

const SuggestionsPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8000/suggestions')  // or your actual API
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error(err));
  }, []);

  if (!data) return <p className="text-center">Loading...</p>;

  return (
    <div className="flex">
      <Responce1 resumeText={data.resumeText} llm1_output={data.llm1_output} />
      <Responce2 resumeText={data.resumeText} llm2_output={data.llm2_output} />
    </div>
  );
};

export default SuggestionsPage;
