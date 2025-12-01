import React from 'react';

const Navigation = ({ currentAccount, onConnectWallet }) => {
  return (
    <div className="navbar bg-base-100 shadow-lg">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">🎫 TicketNFT Platform</a>
      </div>
      <div className="flex-none">
        {currentAccount ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <div className="w-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {currentAccount.slice(0, 6)}...{currentAccount.slice(-4)}
                </span>
              </div>
            </div>
            <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
              <li><a>Mon Profil</a></li>
              <li><a>Paramètres</a></li>
              <li><a>Déconnexion</a></li>
            </ul>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={onConnectWallet}>
            🔓 Connecter Wallet
          </button>
        )}
      </div>
    </div>
  );
};

export default Navigation;