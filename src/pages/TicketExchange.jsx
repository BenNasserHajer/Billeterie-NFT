// import React, { useState, useEffect } from 'react';
// import blockchainService from '../services/blockchainService';

// const TicketExchange = () => {
//   const [exchangeForm, setExchangeForm] = useState({
//     proposerTokenId: '',
//     counterparty: '',
//     requestedTokenId: ''
//   });
//   const [proposals, setProposals] = useState([]);
//   const [userTickets, setUserTickets] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState('propose'); // 'propose' ou 'myProposals'
//   const [connected, setConnected] = useState(false);

//   useEffect(() => {
//     checkConnection();
//   }, []);

//   const checkConnection = async () => {
//     if (blockchainService.isConnected) {
//       setConnected(true);
//       loadUserData();
//     }
//   };

//   const connectWallet = async () => {
//     try {
//       setLoading(true);
//       await blockchainService.connectWallet();
//       setConnected(true);
//       await loadUserData();
//     } catch (error) {
//       alert(`Erreur de connexion: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadUserData = async () => {
//     if (!blockchainService.isConnected) return;
    
//     setLoading(true);
//     try {
//       const [userProposals, availableTickets] = await Promise.all([
//         blockchainService.getUserProposals(),
//         blockchainService.getAvailableTicketsForExchange()
//       ]);
      
//       setProposals(userProposals);
//       setUserTickets(availableTickets);
//     } catch (error) {
//       console.error('Erreur chargement données:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleProposeSwap = async (e) => {
//     e.preventDefault();
    
//     if (!blockchainService.isConnected) {
//       alert('Veuillez d\'abord connecter votre wallet');
//       return;
//     }

//     setLoading(true);
//     try {
//       const result = await blockchainService.proposeSwap(
//         parseInt(exchangeForm.proposerTokenId),
//         exchangeForm.counterparty || undefined,
//         parseInt(exchangeForm.requestedTokenId)
//       );

//       if (result.success) {
//         alert(`✅ Échange proposé avec succès! (ID: ${result.proposalId})`);
//         setExchangeForm({
//           proposerTokenId: '',
//           counterparty: '',
//           requestedTokenId: ''
//         });
//         await loadUserData();
//       }
//     } catch (error) {
//       console.error('Erreur proposition échange:', error);
//       alert(`❌ Erreur: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAcceptSwap = async (proposalId) => {
//     if (!window.confirm('Êtes-vous sûr de vouloir accepter cet échange ?')) return;

//     setLoading(true);
//     try {
//       await blockchainService.acceptSwap(proposalId);
//       alert('✅ Échange accepté avec succès!');
//       await loadUserData();
//     } catch (error) {
//       console.error('Erreur acceptation échange:', error);
//       alert(`❌ Erreur: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRejectSwap = async (proposalId) => {
//     if (!window.confirm('Êtes-vous sûr de vouloir rejeter cet échange ?')) return;

//     setLoading(true);
//     try {
//       await blockchainService.rejectSwap(proposalId);
//       alert('✅ Échange rejeté!');
//       await loadUserData();
//     } catch (error) {
//       console.error('Erreur rejet échange:', error);
//       alert(`❌ Erreur: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancelSwap = async (proposalId) => {
//     if (!window.confirm('Êtes-vous sûr de vouloir annuler cet échange ?')) return;

//     setLoading(true);
//     try {
//       await blockchainService.cancelSwap(proposalId);
//       alert('✅ Échange annulé!');
//       await loadUserData();
//     } catch (error) {
//       console.error('Erreur annulation échange:', error);
//       alert(`❌ Erreur: ${error.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatusBadge = (status, statusRaw) => {
//     const baseClass = "badge";
//     switch (statusRaw) {
//       case 0: return <span className={`${baseClass} badge-warning`}>⏳ {status}</span>;
//       case 1: return <span className={`${baseClass} badge-success`}>✅ {status}</span>;
//       case 2: return <span className={`${baseClass} badge-error`}>❌ {status}</span>;
//       case 3: return <span className={`${baseClass} badge-neutral`}>🚫 {status}</span>;
//       default: return <span className={`${baseClass} badge-neutral`}>❓ {status}</span>;
//     }
//   };

//   if (!connected) {
//     return (
//       <div className="p-6">
//         <div className="hero bg-base-200 rounded-lg">
//           <div className="hero-content text-center">
//             <div className="max-w-md">
//               <h1 className="text-5xl font-bold">🔄 Échange de Tickets</h1>
//               <p className="py-6">
//                 Connectez votre wallet pour échanger vos tickets avec d'autres collectionneurs
//               </p>
//               <button 
//                 className="btn btn-primary"
//                 onClick={connectWallet}
//                 disabled={loading}
//               >
//                 {loading ? 'Connexion...' : '🔗 Connecter Wallet'}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-bold">🔄 Échange de Tickets</h2>
//         <button 
//           className="btn btn-outline btn-sm"
//           onClick={loadUserData}
//           disabled={loading}
//         >
//           🔄 Actualiser
//         </button>
//       </div>

//       {/* Onglets */}
//       <div className="tabs tabs-boxed mb-6">
//         <button 
//           className={`tab ${activeTab === 'propose' ? 'tab-active' : ''}`}
//           onClick={() => setActiveTab('propose')}
//         >
//           📨 Proposer un échange
//         </button>
//         <button 
//           className={`tab ${activeTab === 'myProposals' ? 'tab-active' : ''}`}
//           onClick={() => setActiveTab('myProposals')}
//         >
//           📋 Mes échanges ({proposals.length})
//         </button>
//       </div>

//       {loading ? (
//         <div className="flex justify-center items-center py-12">
//           <span className="loading loading-spinner loading-lg text-primary"></span>
//           <span className="ml-4">Chargement...</span>
//         </div>
//       ) : (
//         <>
//           {/* Formulaire de proposition */}
//           {activeTab === 'propose' && (
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//               <div className="card bg-base-200 p-6">
//                 <h3 className="text-lg font-semibold mb-4">📨 Proposer un échange</h3>
//                 <form onSubmit={handleProposeSwap} className="space-y-4">
//                   <div className="form-control">
//                     <label className="label">
//                       <span className="label-text">Votre ticket à échanger</span>
//                     </label>
//                     <select
//                       className="select select-bordered"
//                       value={exchangeForm.proposerTokenId}
//                       onChange={(e) => setExchangeForm({...exchangeForm, proposerTokenId: e.target.value})}
//                       required
//                     >
//                       <option value="">Sélectionnez votre ticket</option>
//                       {userTickets.map(ticket => (
//                         <option key={ticket.tokenId} value={ticket.tokenId}>
//                           #{ticket.tokenId} - {ticket.eventTitle} ({ticket.used ? 'Utilisé' : 'Valide'})
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div className="form-control">
//                     <label className="label">
//                       <span className="label-text">Ticket souhaité (ID)</span>
//                     </label>
//                     <input
//                       type="number"
//                       placeholder="Ex: 456"
//                       className="input input-bordered"
//                       value={exchangeForm.requestedTokenId}
//                       onChange={(e) => setExchangeForm({...exchangeForm, requestedTokenId: e.target.value})}
//                       required
//                     />
//                   </div>

//                   <div className="form-control">
//                     <label className="label">
//                       <span className="label-text">Adresse du propriétaire (optionnel)</span>
//                     </label>
//                     <input
//                       type="text"
//                       placeholder="0x... (laisser vide pour offre ouverte)"
//                       className="input input-bordered"
//                       value={exchangeForm.counterparty}
//                       onChange={(e) => setExchangeForm({...exchangeForm, counterparty: e.target.value})}
//                     />
//                     <label className="label">
//                       <span className="label-text-alt">
//                         Si vide, n'importe qui peut accepter votre offre
//                       </span>
//                     </label>
//                   </div>

//                   <button 
//                     type="submit" 
//                     className="btn btn-primary w-full"
//                     disabled={loading || userTickets.length === 0}
//                   >
//                     {loading ? '⏳ Proposition...' : '📨 Proposer l\'échange'}
//                   </button>

//                   {userTickets.length === 0 && (
//                     <div className="alert alert-warning">
//                       <span>❌ Vous n'avez aucun ticket valide à échanger</span>
//                     </div>
//                   )}
//                 </form>
//               </div>

//               {/* Mes tickets disponibles */}
//               <div className="card bg-base-200 p-6">
//                 <h3 className="text-lg font-semibold mb-4">🎫 Mes tickets disponibles</h3>
//                 {userTickets.length === 0 ? (
//                   <div className="text-center py-8">
//                     <div className="text-4xl mb-2">🎫</div>
//                     <p className="text-gray-500">Aucun ticket disponible pour échange</p>
//                     <p className="text-sm text-gray-400">Les tickets utilisés ou pour des événements passés ne peuvent pas être échangés</p>
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {userTickets.map(ticket => (
//                       <div key={ticket.tokenId} className="bg-base-100 p-3 rounded-lg">
//                         <div className="flex justify-between items-center">
//                           <div>
//                             <p className="font-semibold">Ticket #{ticket.tokenId}</p>
//                             <p className="text-sm text-gray-600">{ticket.eventTitle}</p>
//                             <p className="text-xs text-gray-500">
//                               {ticket.eventDate?.toLocaleDateString('fr-FR')}
//                             </p>
//                           </div>
//                           <span className="badge badge-success">Valide</span>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}

//           {/* Liste des propositions */}
//           {activeTab === 'myProposals' && (
//             <div>
//               <h3 className="text-lg font-semibold mb-4">
//                 📋 Mes propositions d'échange ({proposals.length})
//               </h3>
              
//               {proposals.length === 0 ? (
//                 <div className="text-center py-12">
//                   <div className="text-6xl mb-4">🔍</div>
//                   <p className="text-lg text-gray-500">Aucune proposition d'échange</p>
//                   <p className="text-sm text-gray-400 mt-2">
//                     Créez votre première proposition dans l'onglet "Proposer un échange"
//                   </p>
//                 </div>
//               ) : (
//                 <div className="grid gap-4">
//                   {proposals.map(proposal => (
//                     <div key={proposal.proposalId} className="card bg-base-100 shadow-lg">
//                       <div className="card-body">
//                         <div className="flex justify-between items-start">
//                           <div className="flex-1">
//                             <div className="flex items-center gap-4 mb-3">
//                               <h4 className="card-title">Échange #{proposal.proposalId}</h4>
//                               {getStatusBadge(proposal.status, proposal.statusRaw)}
//                             </div>
                            
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                               {/* Ticket proposé */}
//                               <div className="bg-base-200 p-3 rounded">
//                                 <p className="font-semibold text-sm">Votre ticket:</p>
//                                 <p className="text-lg">#{proposal.proposerTokenId}</p>
//                                 <p className="text-sm text-gray-600">
//                                   {proposal.proposerTicket?.eventTitle || 'Chargement...'}
//                                 </p>
//                               </div>
                              
//                               {/* Ticket demandé */}
//                               <div className="bg-base-200 p-3 rounded">
//                                 <p className="font-semibold text-sm">Ticket demandé:</p>
//                                 <p className="text-lg">#{proposal.requestedTokenId}</p>
//                                 <p className="text-sm text-gray-600">
//                                   {proposal.requestedTicket?.eventTitle || 'Chargement...'}
//                                 </p>
//                               </div>
//                             </div>
                            
//                             <div className="mt-3 text-sm text-gray-500">
//                               <p>👤 {proposal.counterparty === ethers.ZeroAddress ? 
//                                 'Offre ouverte à tous' : 
//                                 `Destiné à: ${proposal.counterparty.substring(0, 8)}...`
//                               }</p>
//                               <p>📅 Proposé le: {proposal.timestamp.toLocaleDateString('fr-FR')}</p>
//                             </div>
//                           </div>
                          
//                           {/* Actions */}
//                           <div className="flex flex-col gap-2 ml-4">
//                             {proposal.isActive && proposal.proposer.toLowerCase() === blockchainService.currentAddress?.toLowerCase() && (
//                               <button 
//                                 className="btn btn-error btn-sm"
//                                 onClick={() => handleCancelSwap(proposal.proposalId)}
//                                 disabled={loading}
//                               >
//                                 🚫 Annuler
//                               </button>
//                             )}
                            
//                             {proposal.isActive && proposal.proposer.toLowerCase() !== blockchainService.currentAddress?.toLowerCase() && (
//                               <>
//                                 <button 
//                                   className="btn btn-success btn-sm"
//                                   onClick={() => handleAcceptSwap(proposal.proposalId)}
//                                   disabled={loading}
//                                 >
//                                   ✅ Accepter
//                                 </button>
//                                 <button 
//                                   className="btn btn-error btn-sm"
//                                   onClick={() => handleRejectSwap(proposal.proposalId)}
//                                   disabled={loading}
//                                 >
//                                   ❌ Refuser
//                                 </button>
//                               </>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// };

// export default TicketExchange;


import React, { useState, useEffect } from 'react';
import blockchainService from '../services/blockchainService';
import { ethers } from 'ethers'; // ✅ AJOUTÉ

const TicketExchange = () => {
  const [exchangeForm, setExchangeForm] = useState({
    proposerTokenId: '',
    counterparty: '',
    requestedTokenId: ''
  });
  const [proposals, setProposals] = useState([]);
  const [userTickets, setUserTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('propose');
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    if (blockchainService.isConnected) {
      setConnected(true);
      loadUserData();
    }
  };

  const connectWallet = async () => {
    try {
      setLoading(true);
      await blockchainService.connectWallet();
      setConnected(true);
      await loadUserData();
    } catch (error) {
      alert(`Erreur de connexion: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    if (!blockchainService.isConnected) return;
    
    setLoading(true);
    try {
      const [userProposals, availableTickets] = await Promise.all([
        blockchainService.getUserProposals(),
        blockchainService.getAvailableTicketsForExchange()
      ]);
      
      setProposals(userProposals);
      setUserTickets(availableTickets);
    } catch (error) {
      console.error('Erreur chargement données:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ AMÉLIORÉ : Validation complète avant proposition
  const handleProposeSwap = async (e) => {
    e.preventDefault();
    
    if (!blockchainService.isConnected) {
      alert('Veuillez d\'abord connecter votre wallet');
      return;
    }

    const proposerTokenId = parseInt(exchangeForm.proposerTokenId);
    const requestedTokenId = parseInt(exchangeForm.requestedTokenId);

    // ✅ Validation : Tickets différents
    if (proposerTokenId === requestedTokenId) {
      alert('❌ Vous ne pouvez pas échanger un ticket avec lui-même !');
      return;
    }

    // ✅ Validation : Le ticket demandé existe
    try {
      const exists = await blockchainService.tokenExists(requestedTokenId);
      if (!exists) {
        alert(`❌ Le ticket #${requestedTokenId} n'existe pas !`);
        return;
      }
    } catch (error) {
      alert(`❌ Impossible de vérifier le ticket #${requestedTokenId}`);
      return;
    }

    setLoading(true);
    try {
      const result = await blockchainService.proposeSwap(
        proposerTokenId,
        exchangeForm.counterparty || undefined,
        requestedTokenId
      );

      if (result.success) {
        alert(`✅ Échange proposé avec succès! (ID: ${result.proposalId})`);
        setExchangeForm({
          proposerTokenId: '',
          counterparty: '',
          requestedTokenId: ''
        });
        await loadUserData();
      }
    } catch (error) {
      console.error('Erreur proposition échange:', error);
      alert(`❌ Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptSwap = async (proposalId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir accepter cet échange ?')) return;

    setLoading(true);
    try {
      await blockchainService.acceptSwap(proposalId);
      alert('✅ Échange accepté avec succès!');
      await loadUserData();
    } catch (error) {
      console.error('Erreur acceptation échange:', error);
      alert(`❌ Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRejectSwap = async (proposalId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir rejeter cet échange ?')) return;

    setLoading(true);
    try {
      await blockchainService.rejectSwap(proposalId);
      alert('✅ Échange rejeté!');
      await loadUserData();
    } catch (error) {
      console.error('Erreur rejet échange:', error);
      alert(`❌ Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSwap = async (proposalId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir annuler cet échange ?')) return;

    setLoading(true);
    try {
      await blockchainService.cancelSwap(proposalId);
      alert('✅ Échange annulé!');
      await loadUserData();
    } catch (error) {
      console.error('Erreur annulation échange:', error);
      alert(`❌ Erreur: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status, statusRaw) => {
    const baseClass = "badge";
    switch (statusRaw) {
      case 0: return <span className={`${baseClass} badge-warning`}>⏳ {status}</span>;
      case 1: return <span className={`${baseClass} badge-success`}>✅ {status}</span>;
      case 2: return <span className={`${baseClass} badge-error`}>❌ {status}</span>;
      case 3: return <span className={`${baseClass} badge-neutral`}>🚫 {status}</span>;
      default: return <span className={`${baseClass} badge-neutral`}>❓ {status}</span>;
    }
  };

  if (!connected) {
    return (
      <div className="p-6">
        <div className="hero bg-base-200 rounded-lg">
          <div className="hero-content text-center">
            <div className="max-w-md">
              <h1 className="text-5xl font-bold">🔄 Échange de Tickets</h1>
              <p className="py-6">
                Connectez votre wallet pour échanger vos tickets avec d'autres collectionneurs
              </p>
              <button 
                className="btn btn-primary"
                onClick={connectWallet}
                disabled={loading}
              >
                {loading ? 'Connexion...' : '🔗 Connecter Wallet'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">🔄 Échange de Tickets</h2>
        <button 
          className="btn btn-outline btn-sm"
          onClick={loadUserData}
          disabled={loading}
        >
          🔄 Actualiser
        </button>
      </div>

      <div className="tabs tabs-boxed mb-6">
        <button 
          className={`tab ${activeTab === 'propose' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('propose')}
        >
          📨 Proposer un échange
        </button>
        <button 
          className={`tab ${activeTab === 'myProposals' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('myProposals')}
        >
          📋 Mes échanges ({proposals.length})
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <span className="ml-4">Chargement...</span>
        </div>
      ) : (
        <>
          {activeTab === 'propose' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="card bg-base-200 p-6">
                <h3 className="text-lg font-semibold mb-4">📨 Proposer un échange</h3>
                <form onSubmit={handleProposeSwap} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Votre ticket à échanger</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={exchangeForm.proposerTokenId}
                      onChange={(e) => setExchangeForm({...exchangeForm, proposerTokenId: e.target.value})}
                      required
                    >
                      <option value="">Sélectionnez votre ticket</option>
                      {userTickets.map(ticket => (
                        <option key={ticket.tokenId} value={ticket.tokenId}>
                          #{ticket.tokenId} - {ticket.eventTitle} ({ticket.used ? 'Utilisé' : 'Valide'})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Ticket souhaité (ID)</span>
                    </label>
                    <input
                      type="number"
                      placeholder="Ex: 456"
                      className="input input-bordered"
                      value={exchangeForm.requestedTokenId}
                      onChange={(e) => setExchangeForm({...exchangeForm, requestedTokenId: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Adresse du propriétaire (optionnel)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="0x... (laisser vide pour offre ouverte)"
                      className="input input-bordered"
                      value={exchangeForm.counterparty}
                      onChange={(e) => setExchangeForm({...exchangeForm, counterparty: e.target.value})}
                    />
                    <label className="label">
                      <span className="label-text-alt">
                        Si vide, n'importe qui peut accepter votre offre
                      </span>
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary w-full"
                    disabled={loading || userTickets.length === 0}
                  >
                    {loading ? '⏳ Proposition...' : '📨 Proposer l\'échange'}
                  </button>

                  {userTickets.length === 0 && (
                    <div className="alert alert-warning">
                      <span>❌ Vous n'avez aucun ticket valide à échanger</span>
                    </div>
                  )}
                </form>
              </div>

              <div className="card bg-base-200 p-6">
                <h3 className="text-lg font-semibold mb-4">🎫 Mes tickets disponibles</h3>
                {userTickets.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-4xl mb-2">🎫</div>
                    <p className="text-gray-500">Aucun ticket disponible pour échange</p>
                    <p className="text-sm text-gray-400">Les tickets utilisés ou pour des événements passés ne peuvent pas être échangés</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {userTickets.map(ticket => (
                      <div key={ticket.tokenId} className="bg-base-100 p-3 rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">Ticket #{ticket.tokenId}</p>
                            <p className="text-sm text-gray-600">{ticket.eventTitle}</p>
                            <p className="text-xs text-gray-500">
                              {ticket.eventDate?.toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          <span className="badge badge-success">Valide</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'myProposals' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                📋 Mes propositions d'échange ({proposals.length})
              </h3>
              
              {proposals.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <p className="text-lg text-gray-500">Aucune proposition d'échange</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Créez votre première proposition dans l'onglet "Proposer un échange"
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {proposals.map(proposal => (
                    <div key={proposal.proposalId} className="card bg-base-100 shadow-lg">
                      <div className="card-body">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-3">
                              <h4 className="card-title">Échange #{proposal.proposalId}</h4>
                              {getStatusBadge(proposal.status, proposal.statusRaw)}
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-base-200 p-3 rounded">
                                <p className="font-semibold text-sm">Votre ticket:</p>
                                <p className="text-lg">#{proposal.proposerTokenId}</p>
                                <p className="text-sm text-gray-600">
                                  {proposal.proposerTicket?.eventTitle || 'Chargement...'}
                                </p>
                              </div>
                              
                              <div className="bg-base-200 p-3 rounded">
                                <p className="font-semibold text-sm">Ticket demandé:</p>
                                <p className="text-lg">#{proposal.requestedTokenId}</p>
                                <p className="text-sm text-gray-600">
                                  {proposal.requestedTicket?.eventTitle || 'Chargement...'}
                                </p>
                              </div>
                            </div>
                            
                            <div className="mt-3 text-sm text-gray-500">
                              <p>👤 {proposal.counterparty === ethers.ZeroAddress ? 
                                'Offre ouverte à tous' : 
                                `Destiné à: ${proposal.counterparty.substring(0, 8)}...`
                              }</p>
                              <p>📅 Proposé le: {proposal.timestamp.toLocaleDateString('fr-FR')}</p>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 ml-4">
                            {proposal.isActive && proposal.proposer.toLowerCase() === blockchainService.currentAddress?.toLowerCase() && (
                              <button 
                                className="btn btn-error btn-sm"
                                onClick={() => handleCancelSwap(proposal.proposalId)}
                                disabled={loading}
                              >
                                🚫 Annuler
                              </button>
                            )}
                            
                            {proposal.isActive && proposal.proposer.toLowerCase() !== blockchainService.currentAddress?.toLowerCase() && (
                              <>
                                <button 
                                  className="btn btn-success btn-sm"
                                  onClick={() => handleAcceptSwap(proposal.proposalId)}
                                  disabled={loading}
                                >
                                  ✅ Accepter
                                </button>
                                <button 
                                  className="btn btn-error btn-sm"
                                  onClick={() => handleRejectSwap(proposal.proposalId)}
                                  disabled={loading}
                                >
                                  ❌ Refuser
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TicketExchange;