import Section from '../components/layout/Section.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import Breadcrumb from '../components/ui/Breadcrumb.jsx';
import feedback from '../data/feedbacks.json'
import QuoteCard from '../components/ui/QuoteCard.jsx';
import { CardFitLife } from '../components/ui/TelefoneCard.jsx';


function FeedbackPage() {
    const total = feedback.length;

    const somaNotas = feedback.reduce((acc, item) => acc + item.avaliacao, 0);
    const media = total > 0 ? (somaNotas / total).toFixed(1) : '0.0';

    const distribuicao = [5, 4, 3, 2, 1].map((nota) => {
        const quantidade = feedback.filter((item) => item.avaliacao === nota).length;
        const porcentagem = total > 0 ? Math.round((quantidade / total) * 100) : 0;


        return { nota, porcentagem };
    });

    const feedBackPrincipal = feedback.filter((feed) => feed.principal === true)

    return (
        <>
            <Section id='feedbackSectionTop'>
                <div className="feedback-contain">
                    <div className="title-section">
                        <Breadcrumb
                            items={[
                                { label: 'Início', path: '/home' },
                                { label: 'FeedBacks', path: '/feedbacks' },
                                { label: 'Todos os Feedbacks' }
                            ]}
                        />
                        <div className="container-avaliacao">
                            <div className="title-feedback-page">
                                <SectionHeader
                                    subtitle='FEEDBACK DOS CLIENTES'
                                    title='O que meus clientes dizem sobre trabalhar comigo'
                                    description='Resultados reais e relacionamentos de confiança. Veja a opinião de quem já viveu o processo do briefing à entrega.'
                                />
                            </div>
                            <div className="card-avaliacao">
                                <Box>
                                    <h2>{media}</h2>
                                    <p>/ 5</p>
                                </Box>
                                <div className="estrelas">
                                    {Array.from({ length: feedback.avaliacao }).map((_, index) => (
                                        <i key={index} className="fa-solid fa-star"></i>
                                    ))}
                                    <p>Baseado em {feedback.length} avaliações</p>
                                </div>
                                <Stack spacing={0.75}>
                                    {distribuicao.map((item) => (
                                        <Stack key={item.nota} direction="row" alignItems="center" spacing={2}>
                                            <Typography fontWeight="bold" sx={{ minWidth: 6 }}>
                                                {item.nota}
                                            </Typography>
                                            <Box sx={{ flexGrow: 1 }}>
                                                <LinearProgress
                                                    variant='determinate'
                                                    value={item.porcentagem}
                                                    sx={{
                                                        height: 8,
                                                        borderRadius: 5,
                                                        backgroundColor: '#e5e7eb',
                                                        '& .MuiLinearProgress-bar': {
                                                            borderRadius: 5,
                                                            backgroundColor: '#dc2626'
                                                        }
                                                    }}
                                                />
                                            </Box>
                                            <Typography
                                                variant='body2'
                                                color='text.secondary'
                                                xs={{ minWidth: 20, textAlign: 'right' }}
                                            >
                                                {item.porcentagem}%
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
            <Section id='sectionContentFeedback'>
                <div className="content-feedback-page">
                    {feedBackPrincipal.map((f) => (
                        <div className="card-principal">
                            <div className="content-comentario-principal">
                                <QuoteCard />
                                <div className="avaliacao-card-principal">
                                    <div className="cliente-principal">
                                        <div className="inicial">
                                            <h4>{f.iniciais}</h4>
                                        </div>
                                        <div className="cliente-dados">
                                            <h5>{f.cliente}</h5>
                                            <p>{f.cargo}</p>
                                        </div>
                                        <div className="estrelas-avaliacao">
                                            {Array.from({ length: f.avaliacao }).map((_, index) => (
                                                <i key={index} className="fa-solid fa-star"></i>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-desenho fixed">
                            <CardFitLife />
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </>
    )
}

export default FeedbackPage