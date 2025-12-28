import { useState, useEffect } from 'react';
import { client, queries } from './sanityClient';
import { Project, PhotoLocation, GearItem, CodingProject, HeroData, IntroData, ShopItem } from '../types';

export function useSanityData() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [locations, setLocations] = useState<PhotoLocation[]>([]);
    const [gear, setGear] = useState<GearItem[]>([]);
    const [vibeCoding, setVibeCoding] = useState<CodingProject[]>([]);
    const [hero, setHero] = useState<HeroData | null>(null);
    const [intro, setIntro] = useState<IntroData | null>(null);
    const [shopItems, setShopItems] = useState<ShopItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                // #region agent log
                fetch('http://127.0.0.1:7243/ingest/63c05c3a-b0b0-4b2a-8648-88b8348ba5bf', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sessionId: 'debug-session',
                        runId: 'run1',
                        hypothesisId: 'A',
                        location: 'services/useSanityData.ts:17',
                        message: 'fetchData start',
                        data: {},
                        timestamp: Date.now(),
                    }),
                }).catch(() => { });
                // #endregion

                const [projectsData, locationsData, gearData, vibeCodingData, heroData, introData, shopItemsData] = await Promise.all([
                    client.fetch(queries.projects),
                    client.fetch(queries.locations),
                    client.fetch(queries.gear),
                    client.fetch(queries.vibeCoding),
                    client.fetch(queries.hero),
                    client.fetch(queries.intro),
                    client.fetch(queries.shopItems),
                ]);

                // #region agent log
                fetch('http://127.0.0.1:7243/ingest/63c05c3a-b0b0-4b2a-8648-88b8348ba5bf', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sessionId: 'debug-session',
                        runId: 'run1',
                        hypothesisId: 'A',
                        location: 'services/useSanityData.ts:27',
                        message: 'fetchData success',
                        data: {
                            projectsCount: projectsData?.length ?? 0,
                            locationsCount: locationsData?.length ?? 0,
                            gearCount: gearData?.length ?? 0,
                            vibeCodingCount: vibeCodingData?.length ?? 0,
                            projectSample: projectsData?.[0]?.id || null,
                            vibeSample: vibeCodingData?.[0]?.id || null,
                        },
                        timestamp: Date.now(),
                    }),
                }).catch(() => { });
                // #endregion

                setProjects(projectsData);
                setLocations(locationsData);
                setGear(gearData);
                setVibeCoding(vibeCodingData);
                setHero(heroData);
                setIntro(introData);
                setShopItems(shopItemsData);

                // Diagnostic Logs
                console.log('--- Sanity Content Sync Status ---');
                console.log('Project Config:', {
                    projectId: client.config().projectId,
                    dataset: client.config().dataset,
                    useCdn: client.config().useCdn,
                });
                console.table({
                    projects: projectsData?.length ?? 0,
                    locations: locationsData?.length ?? 0,
                    gear: gearData?.length ?? 0,
                    vibeCoding: vibeCodingData?.length ?? 0,
                    shopItems: shopItemsData?.length ?? 0,
                });
                console.log('Hero Section Data:', heroData);
                console.log('Intro Section Data:', introData);
                console.log('---------------------------------');

            } catch (err) {
                // #region agent log
                fetch('http://127.0.0.1:7243/ingest/63c05c3a-b0b0-4b2a-8648-88b8348ba5bf', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        sessionId: 'debug-session',
                        runId: 'run1',
                        hypothesisId: 'C',
                        location: 'services/useSanityData.ts:45',
                        message: 'fetchData error',
                        data: { error: err instanceof Error ? err.message : String(err) },
                        timestamp: Date.now(),
                    }),
                }).catch(() => { });
                // #endregion

                console.error('Error fetching Sanity data:', err);
                setError(err);

            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return { projects, locations, gear, vibeCoding, hero, intro, shopItems, loading, error };
}
