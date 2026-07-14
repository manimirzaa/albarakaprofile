import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';
import {
  Users, GitFork, Grid, User, Info
} from 'lucide-react';

/* ─── CUSTOM NODE COMPONENT FOR ORG CHART ────────────────── */
const OrgNode = ({ data }) => {
  const getBadgeColor = (level) => {
    switch (level) {
      case 'ceo': return 'bg-[#063a24] text-white border border-accent';
      case 'director': return 'bg-[#0d1117] text-white border border-gray-700';
      case 'chief': return 'bg-accent text-white';
      case 'gm': return 'bg-gray-100 text-[#063a24] border border-gray-200';
      default: return 'bg-white text-gray-700 border border-gray-200';
    }
  };

  const accentColor = 
    data.level === 'ceo' ? 'bg-[#063a24]' :
    data.level === 'director' ? 'bg-[#0d1117]' :
    data.level === 'chief' ? 'bg-accent' :
    data.level === 'gm' ? 'bg-primary' : 'bg-gray-300';

  return (
    <div className={`p-4 rounded-xl bg-white border border-gray-200 shadow-md w-56 flex flex-col items-center relative text-center hover:border-accent hover:shadow-lg transition-all duration-300 ${
      data.isSelected ? 'ring-2 ring-accent/30 border-accent shadow-xl' : ''
    }`}>
      {/* Target input handle (at top, except for CEO) */}
      {data.level !== 'ceo' && (
        <Handle 
          type="target" 
          position={Position.Top} 
          style={{ background: '#ba2026', width: '8px', height: '8px' }} 
        />
      )}
      
      {/* Top accent badge */}
      <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full select-none ${getBadgeColor(data.level)}`}>
        {data.level}
      </span>

      {/* Vertical line indicator */}
      <div className={`w-1 h-3 rounded mt-2.5 ${accentColor}`} />

      {/* Member Details */}
      <h4 className="font-bold text-xs text-[#0d1117] mt-1.5 uppercase tracking-wide">{data.name}</h4>
      <p className="text-[10px] text-gray-500 font-semibold mt-0.5 leading-tight">{data.role}</p>

      {/* Source output handle (at bottom, if has children) */}
      {data.hasSource && (
        <Handle 
          type="source" 
          position={Position.Bottom} 
          style={{ background: '#063a24', width: '8px', height: '8px' }} 
        />
      )}
    </div>
  );
};

const nodeTypes = {
  orgNode: OrgNode,
};

/* ─── INITIAL GRAPH DATA DEFINITIONS ──────────────────────── */
const initialNodes = [
  // Level 0 (CEO)
  { id: '1', type: 'orgNode', position: { x: 550, y: 30 }, data: { name: 'Ghulam Ghazi', role: 'CEO', level: 'ceo', hasSource: true, bio: 'Over 30 years of civil engineering and corporate direction, steering premium infrastructure builds nationwide.' } },
  
  // Level 1
  { id: '2', type: 'orgNode', position: { x: 50, y: 170 }, data: { name: 'Nasser Ullah Khan', role: 'Chief Architect', level: 'chief', hasSource: true, bio: 'Master planner leading the design studio, high-rise aesthetics, and advanced building information modeling.' } },
  { id: '3', type: 'orgNode', position: { x: 300, y: 170 }, data: { name: 'Javed Iqbal', role: 'Chief Engineer', level: 'chief', hasSource: false, bio: 'Directs concrete testing, structural loading calculations, and site safety audits.' } },
  { id: '4', type: 'orgNode', position: { x: 550, y: 170 }, data: { name: 'Col Syed Ali', role: 'Chief Engineer', level: 'chief', hasSource: false, bio: 'Retired Military Engineer Services specialist commanding infrastructure and flyover developments.' } },
  { id: '5', type: 'orgNode', position: { x: 800, y: 170 }, data: { name: 'Tariq Hakeem', role: 'Project Manager', level: 'chief', hasSource: true, bio: 'Oversees resource planning, equipment mobilization, and engineering site coordinators.' } },
  { id: '6', type: 'orgNode', position: { x: 1050, y: 170 }, data: { name: 'Ahmad Raza Balouch', role: 'Director', level: 'director', hasSource: false, bio: 'Steers joint venture capital programs and corporate board relations.' } },
  
  // Level 2 (Under Nasser Ullah Khan)
  { id: '7', type: 'orgNode', position: { x: 50, y: 310 }, data: { name: 'Tasawar', role: 'General Manager', level: 'gm', hasSource: true, bio: 'Handles day-to-day administrative operations, workforce coordination, and project execution timelines.' } },
  
  // Level 2 (Under Tariq Hakeem)
  { id: '8', type: 'orgNode', position: { x: 800, y: 310 }, data: { name: 'M. Iqbal', role: 'Civil Engineer', level: 'gm', hasSource: true, bio: 'Focuses on high-tensile steel frame fabrication, soil stability, and concrete masonry checks.' } },

  // Level 3 (Under Tasawar)
  { id: '9', type: 'orgNode', position: { x: 50, y: 450 }, data: { name: 'Syed Fahim Ahmad', role: 'GM Marketing', level: 'gm', hasSource: true, bio: 'Directs client outreach, commercial bidding strategy, and public relations.' } },

  // Level 3 (Under M. Iqbal)
  { id: '10', type: 'orgNode', position: { x: 670, y: 450 }, data: { name: 'Nazar Faraz', role: 'Manager Procurement', level: 'manager', hasSource: false, bio: 'Sources grade-A aggregates, machinery lease terms, and vendor logistics.' } },
  { id: '11', type: 'orgNode', position: { x: 930, y: 450 }, data: { name: 'M Safdar', role: 'Manager Business Liaison', level: 'manager', hasSource: false, bio: 'Coordinates with local municipal planners and licensing boards.' } },

  // Level 4 (Under Syed Fahim Ahmad)
  { id: '12', type: 'orgNode', position: { x: -200, y: 590 }, data: { name: 'Shahid Waqas', role: 'Manager Finance & Admin', level: 'manager', hasSource: false, bio: 'Leads tax compliance, invoice audit, and resource budgeting.' } },
  { id: '13', type: 'orgNode', position: { x: 50, y: 590 }, data: { name: 'M. Rafiq Niazi', role: 'Manager Contracts', level: 'manager', hasSource: false, bio: 'Oversees bid documentation and legal frameworks for joint ventures.' } },
  { id: '14', type: 'orgNode', position: { x: 300, y: 590 }, data: { name: 'Safdar Hussain', role: 'Manager Business Development', level: 'manager', hasSource: false, bio: 'Focuses on strategic private partnerships and new market sectors.' } }
];

const initialEdges = [
  // Level 1 connections
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: true, style: { stroke: '#063a24', strokeWidth: 2 } },
  { id: 'e1-3', source: '1', target: '3', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },
  { id: 'e1-4', source: '1', target: '4', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },
  { id: 'e1-5', source: '1', target: '5', type: 'smoothstep', animated: true, style: { stroke: '#ba2026', strokeWidth: 2 } },
  { id: 'e1-6', source: '1', target: '6', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },

  // Level 2 connections
  { id: 'e2-7', source: '2', target: '7', type: 'smoothstep', style: { stroke: '#063a24', strokeWidth: 2 } },
  { id: 'e5-8', source: '5', target: '8', type: 'smoothstep', style: { stroke: '#ba2026', strokeWidth: 2 } },

  // Level 3 connections
  { id: 'e7-9', source: '7', target: '9', type: 'smoothstep', style: { stroke: '#063a24', strokeWidth: 2 } },
  { id: 'e8-10', source: '8', target: '10', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },
  { id: 'e8-11', source: '8', target: '11', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },

  // Level 4 connections
  { id: 'e9-12', source: '9', target: '12', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },
  { id: 'e9-13', source: '9', target: '13', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } },
  { id: 'e9-14', source: '9', target: '14', type: 'smoothstep', style: { stroke: '#gray', strokeWidth: 1.5 } }
];

/* ─── MAIN TEAM COMPONENT ─────────────────────────────────── */
const Team = () => {
  const [teamList, setTeamList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chart');

  // React Flow states
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [activeNode, setActiveNode] = useState(initialNodes[0].data);

  useEffect(() => {
    api.get('/team')
      .then((res) => {
        setTeamList(res.data || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const onNodeClick = (event, node) => {
    setActiveNode(node.data);
    // Set selection border styling
    setNodes((nds) => 
      nds.map((n) => {
        n.data = { ...n.data, isSelected: n.id === node.id };
        return n;
      })
    );
  };

  return (
    <div className="bg-[#f8faf9] min-h-screen pt-28 pb-20 text-gray-700">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <span className="section-label">Our Leadership</span>
          <h1 className="text-4xl md:text-6xl font-black text-[#0d1117] mt-4 uppercase tracking-tight font-display">
            Management Structure
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-base md:text-lg">
            Steered by certified professional engineers, structural planners, and dedicated site operations directors.
          </p>

          {/* Tab Switcher */}
          <div className="inline-flex bg-gray-100 p-1.5 rounded-xl border border-gray-200/50 mt-10">
            <button 
              onClick={() => setActiveTab('chart')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'chart' 
                  ? 'bg-white text-[#063a24] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <GitFork size={14} /> Organization Chart
            </button>
            <button 
              onClick={() => setActiveTab('directory')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'directory' 
                  ? 'bg-white text-[#063a24] shadow-sm' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <Grid size={14} /> Member Profiles
            </button>
          </div>
        </div>

        {/* Tab 1: Organization Chart View */}
        {activeTab === 'chart' && (
          <div className="flex flex-col gap-8">
            
            {/* React Flow Container */}
            <div className="relative border border-gray-200/50 rounded-2xl bg-white shadow-inner overflow-hidden h-[550px]">
              
              {/* Info panel */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-150 px-3.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest text-gray-500 shadow-sm pointer-events-none">
                <Info size={14} className="text-accent" />
                <span>Scroll to zoom | Drag to pan | Click node to inspect</span>
              </div>

              {/* Main Graph Canvas */}
              <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                onNodeClick={onNodeClick}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.2}
                maxZoom={1.5}
              >
                <Controls showInteractive={false} className="!shadow-md" />
                <MiniMap nodeStrokeWidth={3} zoomable pannable className="!border !border-gray-150 !rounded-lg" />
                <Background variant="dots" gap={16} size={1} color="#eaeeee" />
              </ReactFlow>

            </div>

            {/* Selected Leader Bio */}
            {activeNode && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-white border border-gray-200/80 rounded-2xl shadow-lg flex gap-6 max-w-2xl mx-auto w-full"
              >
                <div className="w-14 h-14 rounded-full bg-[#063a24]/10 border border-[#063a24]/20 flex items-center justify-center shrink-0 text-[#063a24]">
                  <User size={24} />
                </div>
                <div>
                  <span className="text-[9px] font-black text-accent uppercase tracking-widest bg-accent/5 px-2.5 py-0.5 rounded">
                    {activeNode.level}
                  </span>
                  <h3 className="text-lg font-bold text-[#0d1117] mt-1.5 uppercase tracking-wide">{activeNode.name}</h3>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">{activeNode.role}</p>
                  <p className="text-xs text-gray-500 mt-3 leading-relaxed italic">
                    "{activeNode.bio || 'Professional management officer steering project success and structural engineering standard.'}"
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Tab 2: Member Profiles Directory View */}
        {activeTab === 'directory' && (
          <>
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="w-10 h-10 border-4 border-[#063a24] border-t-accent rounded-full animate-spin"></div>
              </div>
            ) : teamList.length === 0 ? (
              <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl max-w-xl mx-auto shadow-sm">
                <Users className="mx-auto text-gray-300 mb-4" size={48} />
                <h3 className="font-bold text-lg text-[#0d1117]">No Profiles Found</h3>
                <p className="text-gray-500 text-sm mt-1">Management directory is currently empty. Add members via Admin dashboard.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {teamList.map((member) => (
                  <div
                    key={member.id}
                    className="p-8 bg-white border border-gray-200/60 rounded-2xl flex flex-col md:flex-row gap-8 hover:border-[#063a24]/30 card-lift shadow-sm group"
                  >
                    {/* Photo frame */}
                    <div className="w-full md:w-44 h-48 bg-gradient-to-tr from-[#032114] to-[#063a24] border border-gray-200/60 rounded-xl overflow-hidden shrink-0 flex items-center justify-center relative shadow-inner">
                      {member.photo_path ? (
                        <img src={member.photo_path} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="font-heading font-black text-white text-5xl opacity-80 group-hover:scale-105 transition-transform select-none">
                          {member.name.split(' ').pop().substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Member information */}
                    <div className="flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-heading font-bold text-[#0d1117] text-xl uppercase tracking-wide group-hover:text-accent transition-colors leading-tight">
                              {member.name}
                            </h3>
                            <p className="text-xs text-accent font-bold uppercase tracking-wider mt-1.5">
                              {member.designation}
                            </p>
                          </div>
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-400 hover:text-[#063a24] transition-colors"
                              title="LinkedIn Profile"
                              aria-label="LinkedIn"
                            >
                              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                <rect x="2" y="9" width="4" height="12" />
                                <circle cx="4" cy="4" r="2" />
                              </svg>
                            </a>
                          )}
                        </div>

                        <div className="flex flex-col gap-1 mt-4 text-[11px] text-gray-500 pb-3 border-b border-gray-100">
                          <div>
                            <strong className="text-gray-600">Qualification:</strong> {member.qualification}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users size={12} className="text-[#063a24]" />
                            <span>Experience: {member.experience}</span>
                          </div>
                        </div>

                        <p className="text-xs text-gray-500 mt-4 leading-relaxed italic">
                          "{member.biography}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default Team;
