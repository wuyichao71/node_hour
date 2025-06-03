import React, {useEffect, useState} from 'react';

import Project from '../modules/Project.js';

import "../../utilities.css"


const Resource = () => {
    const [projNum, setProjNum] = useState(0);
    const [userid, setUserid] = useState([]);
    const fetchData = (url, callback) => {
        fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok: ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            callback(data);
        })
        .catch(err => {
            console.error('Fetch error:', err);
        });
    }
    useEffect(() =>  {
        fetchData("./data/num.json", setProjNum);
        fetchData("./data/userid.json", setUserid);
    }, []);

    const projIndices = Array.from({length: projNum}, (_, n) => n + 1);
    // console.log(projIndices);

    
    return (
        <>
        <h1 className="u-textCenter">Computational Resource</h1>
        {projIndices.map((n, idx) => <Project key={idx} index={n} userid={userid}/>
        )}
        </>
    );
}

export default Resource;