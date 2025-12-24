import { useState, useEffect } from 'react';
import { client, queries } from './sanityClient';
import { Project, PhotoLocation, GearItem, CodingProject } from '../types';

export function useSanityData() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [locations, setLocations] = useState<PhotoLocation[]>([]);
    const [gear, setGear] = useState<GearItem[]>([]);
    const [vibeCoding, setVibeCoding] = useState<CodingProject[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const [projectsData, locationsData, gearData, vibeCodingData] = await Promise.all([
                    client.fetch(queries.projects),
                    client.fetch(queries.locations),
                    client.fetch(queries.gear),
                    client.fetch(queries.vibeCoding),
                ]);

                setProjects(projectsData);
                setLocations(locationsData);
                setGear(gearData);
                setVibeCoding(vibeCodingData);
            } catch (err) {
                console.error('Error fetching Sanity data:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return { projects, locations, gear, vibeCoding, loading, error };
}
