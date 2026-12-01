import { Link } from 'react-router-dom';
import '../ui/Breadcrumb.css';

function Breadcrumb({ items }) {
    return (
        <nav className="navigation-page" ara-label="Breadcump">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;

                return (
                    <span key={item.label} className="breadcrumb-item">
                        {!isLast ? (
                            <>
                                <Link to={item.path} className="breadcrumb-link">
                                    {item.label}
                                </Link>
                                <span className="breadcrumb-separator">/</span>
                            </>
                        ): (
                            <span className="breadcrumb-current">{item.label}</span>
                        )}
                    </span>
                );
            })}
        </nav>
    )
}

export default Breadcrumb