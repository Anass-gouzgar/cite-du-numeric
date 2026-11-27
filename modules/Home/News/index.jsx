import React from 'react'
import Header from './components/Header';
import Description from './components/Description.jsx';
import CardsContainer from './components/CardsContainer';

const index = () => {
  return (
    <div className='flex flex-col items-center py-10 mb-16 '>
      <header className='flex flex-col px-6 items-start md:flex md:flex-col md:items-center'>
              <Header header="Restez informé" />
      <Description description="Nos derniers événements et ateliers." />
      </header>

      <CardsContainer />
    </div>
  );
}

export default index