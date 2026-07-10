import React from 'react';
import './Country.css'
import { useState } from 'react';

const Country = ({country,handleVisitedCountries,handleVisitedFlag}) => {
    const[visited,setVisited]= useState(false);

    // console.log(country)
    const handleVisited=()=>{
        if(visited){
            setVisited(false)
        }
        else{
            setVisited(true)
        }
        handleVisitedCountries(country)
    }
    return (
        <div className={`country ${visited &&'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name:{country.name.common}</h3>
            <p>Population:{country.population.population}</p>
            <p>Continent:{country.continents.continents}</p>
            <p>Area:{country.area.area}{country.area.area>30000?" Big Country":' Small Country'}</p>
            <button onClick={handleVisited}>{visited?' visited':'Not Visited'}</button>
            <button onClick={()=>{handleVisitedFlag(country.flags.flags.png)}}>Add Visited flag:</button>
        </div>
    );
};
export default Country;