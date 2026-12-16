import { UserCircle, LogOut, ChevronDown, ArrowLeftRight } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './index.module.css';
import { useAuth } from '../../context/AuthContext';

export function Header() {
  const { usuario, isGilog, logout } = useAuth();
  const currentUser = usuario || 'Usuário';
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    logout(); // já chama /api/logout, limpa o estado e redireciona
  };

  return (
    <header className={styles.header}>

      {/* Faixa institucional superior */}
      <div className={styles.topBar}>
        <div className={styles.topBarContainer}>
          <span className={styles.topBarSubtitle}>Sistema Integrado de Gestão de Transporte</span>
        </div>
      </div>

      {/* Corpo principal do header */}
      <div className={styles.mainHeader}>
        <div className={styles.mainHeaderContainer}>
          <div className={styles.flexBetween}>

            <div className={styles.brand}>
                        <div className={styles.brandMark}>
                          <img
                            src="/images/logo.png"
                            alt="Logo Secretaria de Produção Rural"
                            className={styles.brandLogo} // ou styles['brand-logo']
                          />
                        </div>
                        <div>
                          <p className={styles.brandName}>SEPROR</p>
                          <p className={styles.brandDescription}>
                            Secretaria de Produção Rural
                          </p>
                        </div>
                      </div>

            <div className={styles.rightSection}>
            <div className={styles.userWrapper} ref={ref}>
              <button
                onClick={() => setOpen((v) => !v)}
                className={styles.userButton}
              >
                <div className={styles.avatar}>
                  <UserCircle className={styles.avatarIcon} />
                </div>
                <div className={styles.userInfo}>
                  <p className={styles.userName}>{currentUser}</p>
                </div>
                <ChevronDown
                  className={`${styles.chevronIcon} ${open ? styles.rotate : ''}`}
                />
              </button>

              {/* Dropdown */}
              {open && (
                <div className={styles.dropdown}>
                  {/* Cabeçalho do dropdown */}
                  <div className={styles.dropdownHeader}>
                    <p className={styles.dropdownHeaderTag}>
                      Usuário atual
                    </p>
                    <p className={styles.dropdownHeaderName}>{currentUser}</p>
                  </div>

                  {/* Ações e Navegação */}
                  <div className={styles.dropdownActions}>
                    {/* <button
                      onClick={() => setOpen(false)}
                      className={styles.actionButton}
                    >
                      <div className={styles.actionIconBgBlue}>
                        <ArrowLeftRight className={styles.actionIconBlue} />
                      </div>
                      <span>Trocar usuário</span>
                    </button> */}

                    <div className={styles.dropdownDivider} />

                    {/* Visível para todos os usuários autenticados */}
                    <Link
                      to="/solicitacao"
                      onClick={() => setOpen(false)}
                      className={styles.dropdownItem}
                    >
                      Solicitação de transporte
                    </Link>

                    {/* Itens exclusivos do GILOG */}
                    {isGilog && (
                      <>
                        <div className={styles.dropdownDivider} />

                        <Link
                          to="/manager"
                          onClick={() => setOpen(false)}
                          className={styles.dropdownItem}
                        >
                          Gerenciador de transporte
                        </Link>

                        <Link
                          to="/motoristas"
                          onClick={() => setOpen(false)}
                          className={styles.dropdownItem}
                        >
                          Gerenciar Motoristas
                        </Link>

                        <Link
                          to="/relatorio"
                          onClick={() => setOpen(false)}
                          className={styles.dropdownItem}
                        >
                          Acessar Relatório
                        </Link>
                      </>
                    )}

                    <div className={styles.dropdownDivider} />

                    <button
                      onClick={handleLogout}
                      className={styles.actionButtonDanger}
                    >
                      <div className={styles.actionIconBgRed}>
                        <LogOut className={styles.actionIconRed} />
                      </div>
                      <span>Sair</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.secondaryBrandContainer}>
              <img src="/images/seprorazul.png" alt="Outra Logo" className={styles.secondaryLogo} />
            </div>
            
          </div>

          </div>
        </div>
      </div>
    </header >
  );
}

export default Header;