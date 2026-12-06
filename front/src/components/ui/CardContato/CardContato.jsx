import { useState, useEffect } from 'react'
import './CardContato.css'

function CardContato({ open, onClose }) {

    const tiposProjetos = [
        'Landing Page / Site',
        'Sistema Web sob medida',
        'Automação em Python',
        'E-commerce / Outro',
    ];

    const numeroTelefone = '61984092729';

    const [nome, setNome] = useState('');
    const [tipoProjeto, setTipoProjeto] = useState('');
    const [descricao, setDescricao] = useState('');
    const [errorNome, setErrorNome] = useState('');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && open) onClose();
        }

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nome.trim()) {
            setErrorNome('Por favor, informe seu nome.');
            return;
        }
        const textoBase =
            `Olá Mayckon! Meu nome é *${nome.trim()}*.\n` +
            `Tenho interesse em um projeto de *${tipoProjeto}. \n*` +
            (descricao.trim() ? `\n\n*Resumo da ideia:* ${descricao.trim()}` : '');

        const urlWhatsapp = `https://wa.me/${numeroTelefone}?text=${encodeURIComponent(textoBase)}`;

        window.open(urlWhatsapp, '_blank', 'noopener, noreferrer');

    };

    const linkDireto =
        `https://wa.me/${numeroTelefone}?text=${encodeURIComponent(
            'Olá Mayckon! Vi seu portfólio e gostaria de conversar sobre um projeto.'
        )}`;

    return (
        <>
            <div className="modal-overlay" onClick={onClose} role='dialog' aria-modal='true'>
                <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>Vamos tirar o seu projeto do papel</h2>
                        <button
                            type='button'
                            className='modal-close'
                            onClick={onClose}
                            aria-label='Fechar modal'
                        >
                            &times;
                        </button>
                    </div>
                    <p className="modal-description">
                        Preencha os dados abaixo para iniciarmos uma conversa no WhatsApp com o contexto da sua ideia.
                    </p>
                    <form onSubmit={handleSubmit} className="modal-form" noValidate>
                        <div className="form-group">
                            <label htmlFor="nome">Seu nome:</label>
                            <input 
                                id='nome'
                                type="text" 
                                placeholder='Como devo te chamar?'
                                value={nome}
                                className={errorNome ? 'input-error': ''}
                                onChange={(e) => {
                                    setNome(e.target.value);
                                    if (errorNome) setErrorNome('');
                                }}
                            />
                            {errorNome && <span className='error-text'>{errorNome}</span>}
                        </div>
                        <div className="form-group">
                            <label>Tipo de projeto</label>
                            <div className="chips-group">
                                {tiposProjetos.map((tipo) => (
                                    <button 
                                        key={tipo}
                                        type='button'
                                        className={`chip-btn ${tipoProjeto === tipo ? 'active': ''}`}
                                        onClick={() => setTipoProjeto(tipo)}
                                    >
                                        {tipo}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="descricao">Resumo da ideia (opcional)</label>
                            <input
                                id='descricao'
                                type="text" 
                                rows={3}
                                placeholder='Ex: Preciso automatizar planilhas ou criar um sistema de agendamento.'
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                            />
                        </div>
                        <button type='submit' className="btn-whatsapp">
                            Continuar no Whatsapp <i className="fa-solid fa-arrow-right"></i>
                        </button>
                        <p className="modal-footer-link">
                            Prefere não preencher?{' '}
                            <a href={linkDireto} target='_blank' rel='noopener noreferrer'>
                                Chamar direto no WhatsApp
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CardContato
