import Section from '../../components/layout/Section.jsx';
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb.jsx';
import QuoteCard from '../../components/ui/QuoteCard/QuoteCard.jsx';
import { CardFitLife } from '../../components/ui/TelefoneCard/TelefoneCard.jsx';
import { useState } from 'react';
import CardFeedback from '../../components/ui/CardFeedback/CardFeedback.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import supabase from '../../services/supabase.js';
import { useFeedbacks } from '../../hooks/useFeedbacks.js';
import './FeedBacks.css';

function FeedbackPage() {
    const { feedbacks: feedback, loading } = useFeedbacks();

    const [categoriaFeedbackAtiva, setCategoriaFeedbackAtiva] = useState('Todos');
    const [busca, setBusca] = useState('');

    const [formData, setFormData] = useState({
        cliente: '',
        cargo: '',
        avaliacao: '',
        categoria: '',
        comentario: '',
        projetoSlug: '',
    });

    const [enviado, setEnviado] = useState(false);
    const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });
    const [hoverEstrela, setHoverEstrela] = useState(0);

    const total = feedback.length;

    const somaNotas = feedback.reduce((acc, item) => acc + (Number(item.avaliacao) || 0), 0);
    const media = total > 0 ? (somaNotas / total).toFixed(1) : '0.0';

    const distribuicao = [5, 4, 3, 2, 1].map((nota) => {
        const quantidade = feedback.filter((item) => item.avaliacao === nota).length;
        const porcentagem = total > 0 ? Math.round((quantidade / total) * 100) : 0;

        return { nota, porcentagem };
    });

    const feedBackPrincipal = feedback.filter((feed) => feed.principal === true);

    const categoriaFeedbacks = [
        'Todos',
        ...new Set(feedback.map((f) => f.categoria).filter(Boolean)),
    ];

    const feedbacksFiltrados = feedback.filter((feedFiltrado) => {
        const bateCategoria =
            categoriaFeedbackAtiva === 'Todos' || feedFiltrado.categoria === categoriaFeedbackAtiva;

        const termo = String(busca || '').toLowerCase().trim();
        const bateBusca =
            !termo ||
            String(feedFiltrado.cliente || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.cargo || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.categoria || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.projetoSlug || '').toLowerCase().includes(termo);

        return bateCategoria && bateBusca;
    });

    const empresas = feedback
        .map((f) => {
            const cargo = String(f.cargo || '');
            return cargo.includes('•') ? cargo.split('•')[1]?.trim() : f.cliente;
        })
        .filter(Boolean);

    const totalCategorias = new Set(feedback.map((f) => f.categoria).filter(Boolean)).size;

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!formData.avaliacao) {
            setMensagem({
                tipo: 'erro',
                texto: 'Por favor, selecione uma avaliação de 1 a 5 estrelas.',
            });
            return;
        }

        setEnviado(true);
        setMensagem({ tipo: '', texto: '' });

        const { error } = await supabase.from('feedbacks').insert([
            {
                cliente: formData.cliente.trim(),
                cargo: formData.cargo.trim(),
                iniciais: gerarIniciais(formData.cliente),
                avaliacao: Number(formData.avaliacao),
                categoria: formData.categoria,
                comentario: formData.comentario.trim(),
                projeto_slug: formData.projetoSlug.trim() || null,
                aprovado: false,
                principal: false,
                destaque: false,
            },
        ]);
        setEnviado(false);

        if (error) {
            console.error('Erro supabase', error.message);
            setMensagem({
                tipo: 'erro',
                texto: 'Erro ao enviar o formulário. Tente novamente',
            });
            return;
        }

        setMensagem({
            tipo: 'sucesso',
            texto: 'Obrigado! Sua avaliação foi enviada e aparecerá no site assim que for aprovada',
        });

        setFormData({
            cliente: '',
            cargo: '',
            avaliacao: '',
            categoria: '',
            comentario: '',
            projetoSlug: '',
        });
    }

    function gerarIniciais(nome) {
        const partes = nome.trim().split(/\s+/).filter(Boolean);
        if (partes.length === 0) return 'CL';
        if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
        return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
    }

    return (
        <>
            <Section id='feedbackSectionTop'>
                <div className="feedback-contain">
                    <div className="title-section">
                        <Breadcrumb
                            items={[
                                { label: 'Início', path: '/' },
                                { label: 'FeedBacks', path: '/feedbacks' },
                                { label: 'Todos os Feedbacks' },
                            ]}
                        />
                        <div className="container-avaliacao">
                            <div className="title-feedback-page">
                                <SectionHeader
                                    level="h1"
                                    subtitle='FEEDBACK DOS CLIENTES'
                                    title='O que meus clientes dizem sobre trabalhar comigo'
                                    description='Resultados reais e relacionamentos de confiança. Veja a opinião de quem já viveu o processo do briefing à entrega.'
                                />
                            </div>
                            <div className="card-avaliacao">
                                <Box className="numero-avaliacao">
                                    <h2>{media}</h2>
                                    <p>/ 5</p>
                                </Box>
                                <div className="estrelas">
                                    {[1, 2, 3, 4, 5].map((estrela) => {
                                        const notaNumerica = Number(media);
                                        const cheia = estrela <= Math.floor(notaNumerica);
                                        const meia = !cheia && estrela - 0.5 <= notaNumerica;

                                        return (
                                            <i
                                                key={estrela}
                                                className={`fa-solid ${meia ? 'fa-star-half-stroke' : 'fa-star'} ${cheia || meia ? 'ativa' : ''}`}
                                            ></i>
                                        );
                                    })}
                                </div>
                                <p>Baseado em {feedback.length} avaliações</p>
                                <Stack spacing={0.75}>
                                    {distribuicao.map((item) => (
                                        <Stack key={item.nota} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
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
                                                            backgroundColor: '#dc2626',
                                                        },
                                                    }}
                                                />
                                            </Box>
                                            <Typography
                                                variant='body2'
                                                color='text.secondary'
                                                sx={{ minWidth: 20, textAlign: 'right' }}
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
                        <div key={f.id} className="card-principal">
                            <div className="content-comentario-principal">
                                <QuoteCard comentario={f.comentario} />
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
                                            {Array.from({ length: f.avaliacao || 0 }).map((_, index) => (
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
                <div className="content">
                    <div className="search">
                        <div className="span-categoria-feedbacks">
                            {categoriaFeedbacks.map((categorias) => (
                                <span
                                    key={categorias}
                                    className={`filtro-feedback ${categoriaFeedbackAtiva === categorias ? 'active-filter-feed' : ''}`}
                                    onClick={() =>
                                        setCategoriaFeedbackAtiva(
                                            categoriaFeedbackAtiva === categorias ? 'Todos' : categorias
                                        )
                                    }
                                >
                                    <p>{categorias}</p>
                                    <p
                                        className={`quantidade ${categoriaFeedbackAtiva === categorias ? 'active-quantidade' : ''
                                            }`}
                                    >
                                        {categorias === 'Todos'
                                            ? feedback.length
                                            : feedback.filter((fdb) => fdb.categoria === categorias).length}
                                    </p>
                                </span>
                            ))}
                        </div>
                        <div className="search-bar">
                            <input
                                type="text"
                                className='search-input'
                                placeholder='Pesquisar feedbacks...'
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                            <button type='button' className='search-button'>
                                <i className='fa-solid fa-magnifying-glass'></i>
                            </button>
                        </div>
                    </div>
                    {loading ? (
                        <p>Carregando feedbacks...</p>
                    ) : (
                        <div className="grid-feedbacks">
                            {feedbacksFiltrados.map((fd) => (
                                <CardFeedback
                                    key={fd.id}
                                    id={fd.id}
                                    avaliacao={fd.avaliacao}
                                    comentario={fd.comentario}
                                    iniciais={fd.iniciais}
                                    cliente={fd.cliente}
                                    cargo={fd.cargo}
                                    categoria={fd.categoria}
                                />
                            ))}
                        </div>
                    )}
                    <div className="resumo-confianca">
                        <div className="resumo-numeros">
                            <div className="numero-box">
                                <strong>{feedback.length}</strong>
                                <span>Projetos avaliados</span>
                            </div>
                            <div className="numero-box">
                                <strong>{media}</strong>
                                <span>Nota média geral</span>
                            </div>
                            <div className="numero-box">
                                <strong>{totalCategorias}</strong>
                                <span>Especialidades entregues</span>
                            </div>
                        </div>
                        <div className="resumo-marcas">
                            <p>CLIENTES E PROJETOS ATENDIDOS</p>
                            <div className="marcas-lista">
                                {empresas.map((empresa, index) => (
                                    <span key={index} className='marca-tag'>
                                        {empresa}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
            <Section id='deixarFeedback'>
                <div className="deixar-feedback">
                    <div className="sua-opiniao">
                        <div className="title-sua-opiniao">
                            <SectionHeader
                                subtitle='SUA OPINIÃO'
                                title='Trabalhamos juntos? Deixe seu Feedback'
                                description='Sua avaliação ajuda outras pessoas a conhecerem meu trabalho e me ajuda a melhorar a cada projeto'
                            />
                        </div>
                        <div className="info-opiniao">
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Levam menos de 2 minutos
                            </p>
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Avaliação pública após a aprovação
                            </p>
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Seus dados não são compartilhados
                            </p>
                        </div>
                    </div>
                    <div className="adicionar-feedback">
                        <form onSubmit={handleSubmit}>
                            <div className="grid-adicionar-feedback">
                                <div className="cliente">
                                    <label htmlFor="cliente">Nome:</label>
                                    <input
                                        type="text"
                                        id="cliente"
                                        name="cliente"
                                        value={formData.cliente}
                                        onChange={handleChange}
                                        placeholder='Nome do cliente ou da empresa...'
                                        required
                                    />
                                </div>
                                <div className="cargo">
                                    <label htmlFor="cargo">Digite o seu cargo:</label>
                                    <input
                                        type="text"
                                        id='cargo'
                                        name='cargo'
                                        value={formData.cargo}
                                        onChange={handleChange}
                                        placeholder='Digite seu cargo na empresa ou como autônomo...'
                                        required
                                    />
                                </div>
                                <div className="categoria-adicionar">
                                    <label htmlFor="categoria">Tipo de Projeto:</label>
                                    <select
                                        id='categoria'
                                        name="categoria"
                                        value={formData.categoria}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Selecione a categoria</option>
                                        <option value="Sistemas">Sistemas</option>
                                        <option value="Landing Pages">Landing Pages</option>
                                        <option value="Web Site">Web Site</option>
                                    </select>
                                </div>
                                <div className="projeto-slug">
                                    <label htmlFor="projetoSlug">Nome do Projeto (opcional):</label>
                                    <input
                                        type="text"
                                        id="projetoSlug"
                                        name="projetoSlug"
                                        value={formData.projetoSlug}
                                        onChange={handleChange}
                                        placeholder="Ex: Loja Virtual, Sistema de Agendamento..."
                                    />
                                </div>
                            </div>
                            <div className="grid-avaliacao-comentario">
                                <div className="avaliacao">
                                    <label htmlFor="avaliacao">Avaliação</label>
                                    <div className="estrelas-input" onMouseLeave={() => setHoverEstrela(0)}>
                                        {[1, 2, 3, 4, 5].map((nota) => {
                                            const ativa = nota <= (hoverEstrela || Number(formData.avaliacao));
                                            return (
                                                <button
                                                    key={nota}
                                                    type='button'
                                                    className={`estrela-btn ${ativa ? 'ativa' : ''}`}
                                                    onClick={() => setFormData((prev) => ({ ...prev, avaliacao: nota }))}
                                                    onMouseEnter={() => setHoverEstrela(nota)}
                                                    aria-label={`Avaliar com ${nota} ${nota === 1 ? 'estrela' : 'estrelas'}`}
                                                >
                                                    <i className="fa-solid fa-star"></i>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="comentario">
                                    <label htmlFor="comentario">Seu Depoimento:</label>
                                    <textarea
                                        id="comentario"
                                        name="comentario"
                                        rows={4}
                                        value={formData.comentario}
                                        onChange={handleChange}
                                        placeholder="Conte como foi a experiência do briefing à entrega..."
                                        required
                                    />
                                </div>
                                {mensagem.texto && (
                                    <p className={`mensagem-feedback ${mensagem.tipo}`}>
                                        {mensagem.texto}
                                    </p>
                                )}

                                <button type="submit" disabled={enviado} className="btn-enviar">
                                    {enviado ? 'Enviando...' : 'Enviar Avaliação'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Section>
            <FooterPage />
        </>
    );
}

export default FeedbackPage;
