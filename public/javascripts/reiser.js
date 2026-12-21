async function getStations()
{
    try
    {
        const response = await fetch('/stations');

        if (!response.ok)
        {
            throw new Error('Kunne ikke hente stasjonene');
        }

        const result = await response.json();

        const stations = result.stations;

        const fromStation = document.getElementById('from-station');
        const toStation = document.getElementById('to-station');

        for (let i = 0; i < stations.length; i++)
        {
            const optionFrom = document.createElement('option');
            optionFrom.value = stations[i].id;
            optionFrom.textContent = stations[i].name;

            const optionTo = document.createElement('option');
            optionTo.value = stations[i].id;
            optionTo.textContent = stations[i].name;

            fromStation.appendChild(optionFrom);
            toStation.appendChild(optionTo);
        }

    }
    catch (error)
    {
        console.error('Feil ved henting av stasjoner:', error);
    }
}

getStations();


const searchForm = document.getElementById('journey-search-form');

if(searchForm)
{
    // Når brukeren trykker på knappene skal en event skje
    searchForm.addEventListener('submit', async function(event)
    {
        event.preventDefault();
    
        const from = document.getElementById('from-station').value;
        const to = document.getElementById('to-station').value;
        const date = document.getElementById('travel-date').value;
    
        // URL-parameterene som definerer fra stasjon, til stasjon og dato
        // Query-parametere med andre ord, search?from=1&to=2&date=2026-11-02
        const params = new URLSearchParams(
        {
            from: from,
            to: to,
            date: date
        });
    
        try
        {
            // Henter search-API-endpoint fra backend og bruker params for å definere verdiene
            const response = await fetch(`/journeys/search?${params}`);
    
            if (!response.ok)
            {
                throw new Error('Kunne ikke hente togreiser');
            }
    
            const result = await response.json();
    
            const searchResults = document.getElementById('search-results');


            searchResults.innerHTML = '';

            if (result.journeys.length === 0)
            {
                searchResults.textContent = 'Ingen reiser funnet for valgt strekning og dato.';
                return;
            }

            // Går gjennom alle reisene
            for (let i = 0; i < result.journeys.length; i++)
            {
                const journey = result.journeys[i];

                // Arrayet med stasjonene er filtrert i backend til to stasjoner. To stopp
                const departure = journey.journeyStops[0];
                const arrival = journey.journeyStops[1];

                const journeyCard = document.createElement('div');
                journeyCard.classList.add('journey-card');

                const heading = document.createElement('h3');
                heading.textContent = `${departure.station.name} – ${arrival.station.name}`;

                const departureInfo = document.createElement('p');
                departureInfo.textContent =
                    `Avgang: ${new Date(departure.departureTime).toLocaleTimeString('no-NO', { hour: '2-digit', minute: '2-digit' })}`;

                const arrivalInfo = document.createElement('p');
                arrivalInfo.textContent =
                    `Ankomst: ${new Date(arrival.arrivalTime).toLocaleTimeString('no-NO', { hour: '2-digit', minute: '2-digit' })}`;

                const trainInfo = document.createElement('p');
                trainInfo.textContent = `Tognummer: ${journey.trainId}`;

                // Legger til de lagde html-elementene mellom eksisterende html-elementer
                journeyCard.appendChild(heading);
                journeyCard.appendChild(departureInfo);
                journeyCard.appendChild(arrivalInfo);
                journeyCard.appendChild(trainInfo);

                searchResults.appendChild(journeyCard);
            }
    
        }
        catch (error)
        {
            console.error('Feil ved søk etter reiser:', error);
        }
    });
}
