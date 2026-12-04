import { useState, useEffect, useCallback } from 'react';
import supabase from '../services/supabase.js';

async function buscarDadosFeedbacks() {
    const { data, error } = await supabase
        .from('feedbacks')
        .select('*')
        .order('created_at', { ascending: false });

    if (error || !data) return null;

    return data.map((item) => ({
        ...item,
        avaliacao: Number(item.avaliacao),
        projetoSlug: item.projeto_slug || '',
    }));
}

export function useFeedbacks() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    const recarregar = useCallback(async () => {
        const formatados = await buscarDadosFeedbacks();
        if (formatados) {
            setFeedbacks(formatados);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        let ativo = true;

        async function carregarInicial() {
            const formatados = await buscarDadosFeedbacks();
            if (!ativo) return;

            if (formatados) {
                setFeedbacks(formatados);
            }
            setLoading(false);
        }

        carregarInicial();

        const channel = supabase
            .channel('feedbacks-realtime')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'feedbacks' },
                () => {
                    recarregar();
                }
            )
            .subscribe();

        return () => {
            ativo = false;
            supabase.removeChannel(channel);
        };
    }, [recarregar]);

    return { feedbacks, loading, recarregar };
}