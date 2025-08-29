import React, { useState, useEffect } from 'react';
import { ArrowLeft, Users, Star, DollarSign } from 'lucide-react';

const FantasyFootballApp = () => {
  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [squadData, setSquadData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
// Mock API configuration - replace with your actual endpoints
//   League id : 688f462cbd4cf1cc53c2cf6d
// Season id : 688f462cbd4cf1cc53c2cf6e
   const BASE_URL = "https://fantasyfootball-sqer.onrender.com"
//   const BASE_URL = "http://localhost:3000";
  const SEASON_ID = "688f462cbd4cf1cc53c2cf6e";
  const LEAGUE_ID = "688f462cbd4cf1cc53c2cf6d";

 

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    setLoading(true);
    try {
      // Replace this with actual API call
      const response = await fetch(`${BASE_URL}/seasons/${SEASON_ID}/leagues/${LEAGUE_ID}/teams`);
      const result = await response.json();
      const data = result.data.sort((a, b) => a.team_name.localeCompare(b.team_name));
    //   console.log(data);
      
      setTeams(result.data);
       setLoading(false);
      
      // Using mock data for demonstration
    //   setTimeout(() => {
    //     setTeams(mockTeams);
    //     setLoading(false);
    //   }, 1000);
    } catch (err) {
      setError("Failed to fetch teams");
      setLoading(false);
    }
  };

  const fetchSquadData = async (teamId) => {
    setLoading(true);
    try {
      // Replace this with actual API call
      const response = await fetch(`${BASE_URL}/seasons/${SEASON_ID}/leagues/${LEAGUE_ID}/teams/${teamId}`);
      const result = await response.json();
      setSquadData(result.data);
      setLoading(false);
      // Using mock data for demonstration
    //   setTimeout(() => {
    //     setSquadData(mockSquadData);
    //     setLoading(false);
    //   }, 800);
    } catch (err) {
      setError("Failed to fetch squad data");
      setLoading(false);
    }
  };

  const handleTeamSelect = (team) => {
    setSelectedTeam(team);
    fetchSquadData(team.team_id);
  };

  const handleBackToTeams = () => {
    setSelectedTeam(null);
    setSquadData(null);
  };

  const getPositionColor = (position) => {
    switch (position.toLowerCase()) {
      case 'goalkeeper': return 'bg-yellow-100 text-yellow-800';
      case 'defender': return 'bg-blue-100 text-blue-800';
      case 'midfielder': return 'bg-green-100 text-green-800';
      case 'attacker': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

//   const PlayerCard = ({ player }) => (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
//       <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
//         <img
//           src={player.image_path}
//           alt={player.common_name}
//           className="w-24 h-24 object-cover  border-4 border-white shadow-lg"
//           onError={(e) => {
//             e.target.src = `https://via.placeholder.com/150x150/4A90E2/FFFFFF?text=${player.common_name.split(' ').map(n => n[0]).join('')}`;
//           }}
//         />
//       </div>
//       <div className="p-4">
//         <div className="flex items-center justify-between mb-2">
//           <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPositionColor(player.position)}`}>
//             {player.position}
//           </span>
//           <div className="flex items-center text-green-600 font-bold">
//             <DollarSign className="w-4 h-4" />
//             <span>{player.price}M</span>
//           </div>
//         </div>
//         <h3 className="font-bold text-gray-900 mb-1">{player.common_name}</h3>
//         <p className="text-sm text-gray-600 truncate">{player.player_name}</p>
//       </div>
//     </div>
//   );

 const PlayerCard = ({ player }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-square bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <img
          src={player.image_path}
          alt={player.common_name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x300/4A90E2/FFFFFF?text=${player.common_name.split(' ').map(n => n[0]).join('')}`;
          }}
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPositionColor(player.position)}`}>
            {player.position}
          </span>
          <div className="flex items-center text-green-600 font-bold">
            <DollarSign className="w-4 h-4" />
            <span>{player.price}M</span>
          </div>
        </div>
        <h3 className="font-bold text-gray-900 mb-1">{player.common_name}</h3>
        <p className="text-sm text-gray-600 truncate">{player.player_name}</p>
      </div>
    </div>
  );

  const PositionSection = ({ title, players, icon }) => (
    <div className="mb-8">
      <div className="flex items-center mb-4">
        {icon}
        <h3 className="text-xl font-bold text-gray-800 ml-2">{title}</h3>
        <span className="ml-2 bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm">
          {players.length}
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {players.map((player) => (
          <PlayerCard key={player.player_id} player={player} />
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <p className="text-red-600 text-lg mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {!selectedTeam ? (
          // Teams List View
          <div>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Premier League Teams 2025/26</h1>
              <p className="text-gray-600">Select a team to view their squad details</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {teams.map((team) => (
                <div
                  key={team.team_id}
                  onClick={() => handleTeamSelect(team)}
                  className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
                    <img
                      src={team.image}
                      alt={`${team.team_name} logo`}
                      className="w-full h-full  object-contain hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/150x150/4A90E2/FFFFFF?text=${team.team_name.split(' ').map(n => n[0]).join('')}`;
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 text-center">{team.team_name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Squad Detail View
          <div>
            {squadData && (
              <>
                {/* Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                  <button
                    onClick={handleBackToTeams}
                    className="flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Back to Teams
                  </button>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src={squadData.team_image}
                        alt={`${squadData.team_name} logo`}
                        className="w-16 h-16 object-contain mr-4"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/150x150/4A90E2/FFFFFF?text=${squadData.team_code}`;
                        }}
                      />
                      <div>
                        <h1 className="text-3xl font-bold text-gray-800">{squadData.team_name}</h1>
                        <p className="text-gray-600">Team Code: {squadData.team_code}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center justify-end mb-2">
                        <Users className="w-5 h-5 mr-2 text-blue-600" />
                        <span className="text-lg font-semibold">{squadData.playerCount} Players</span>
                      </div>
                      {squadData.active_coach && (
                        <div className="flex items-center">
                          <img
                            src={squadData.active_coach.coach_image}
                            alt={squadData.active_coach.coach_name}
                            className="w-8 h-8 rounded-full mr-2"
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/50x50/4A90E2/FFFFFF?text=C`;
                            }}
                          />
                          <span className="text-sm text-gray-600">Coach: {squadData.active_coach.coach_name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Players by Position */}
                <div className="space-y-8">
                  {/* Goalkeepers */}
                  {squadData.players.goalkeepers && (
                    <PositionSection
                      title="Goalkeepers"
                      players={squadData.players.goalkeepers.data}
                      icon={<div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">GK</span>
                      </div>}
                    />
                  )}

                  {/* Defenders */}
                  {squadData.players.defenders && (
                    <PositionSection
                      title="Defenders"
                      players={squadData.players.defenders.data}
                      icon={<div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">DEF</span>
                      </div>}
                    />
                  )}

                  {/* Midfielders */}
                  {squadData.players.midfielders && (
                    <PositionSection
                      title="Midfielders"
                      players={squadData.players.midfielders.data}
                      icon={<div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">MID</span>
                      </div>}
                    />
                  )}

                  {/* Attackers */}
                  {squadData.players.attackers && (
                    <PositionSection
                      title="Attackers"
                      players={squadData.players.attackers.data}
                      icon={<div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">ATT</span>
                      </div>}
                    />
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FantasyFootballApp;