import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  ShieldAlert,
  User,
  RotateCcw,
} from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';
import { useAuth } from '../../context/AuthContext';
import { getTodayDateStr } from '../../lib/demoData';
import type { ChatMessage } from '../../types';

export const AIAssistantPage: React.FC = () => {
  const { user } = useAuth();
  const {
    medicines,
    medicationLogs,
    todayWaterTotalMl,
    todayWaterGoalMl,
    todayWaterPercentage,
    nextAppointment,
    reminders,
    medicalRecords,
    timeline,
  } = useHealthData();

  const todayStr = getTodayDateStr();

  const initialMessages: ChatMessage[] = [
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Hello ${user?.fullName?.split(' ')[0] || 'there'}! I am your MedTwin AI Assistant. I can help you review your recorded medicines, today's hydration, upcoming appointments, and personal health documents.\n\nHow can I help you navigate your health routines today?`,
      timestamp: 'Just now',
      suggestedPrompts: [
        'What medicines do I have today?',
        'When is my next appointment?',
        'How much water have I logged today?',
        'What reminders are pending?',
        'Show my recent health records',
        'Summarize my recent routine activity',
      ],
    },
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Context-aware response generator based on live application data
  const generateResponse = (query: string): { text: string; references?: { type: string; summary: string }[] } => {
    const q = query.toLowerCase().trim();

    // 1. Critical safety trigger for emergency or symptom questions
    if (
      q.includes('chest pain') ||
      q.includes('stroke') ||
      q.includes('heart attack') ||
      q.includes('trouble breathing') ||
      q.includes('emergency') ||
      q.includes('severe pain') ||
      q.includes('diagnose') ||
      q.includes('fever') ||
      q.includes('infection') ||
      q.includes('dose change') ||
      q.includes('prescribe')
    ) {
      return {
        text: `⚠️ **Important Clinical Safety Notice**:\nMedTwin AI is an application assistant for personal routine tracking and **does not provide clinical medical diagnoses, prescription recommendations, or emergency triage**.\n\nIf you or someone around you is experiencing acute symptoms, chest discomfort, difficulty breathing, or another medical emergency, please call **emergency services (911 or your local emergency number)** or visit the nearest emergency center immediately.`,
      };
    }

    // 2. Medicines today
    if (q.includes('medicine') || q.includes('medication') || q.includes('pill') || q.includes('dose')) {
      const todayLogs = medicationLogs.filter(l => l.date === todayStr);
      if (todayLogs.length === 0 && medicines.length === 0) {
        return {
          text: `You have no medications or supplements scheduled for today (${todayStr}). You can add one anytime from the My Medicines page.`,
        };
      }
      const list = (todayLogs.length > 0
        ? todayLogs.map(
            l => `• **${l.medicineName}** (${l.dosage}) at **${l.scheduledTime}** — Status: **${l.status}**`
          )
        : medicines.map(m => `• **${m.name}** (${m.dosage}) at **${m.time}** (${m.frequency})`)
      ).join('\n');

      return {
        text: `Here is your medication schedule for today (${todayStr}):\n\n${list}\n\n*Note: Always take medications as directed by your physician or pharmacist.*`,
        references: [
          {
            type: 'Medications',
            summary: `${todayLogs.filter(l => l.status === 'Taken').length} of ${
              todayLogs.length || medicines.length
            } doses marked taken`,
          },
        ],
      };
    }

    // 3. Next appointment
    if (q.includes('appointment') || q.includes('doctor') || q.includes('visit') || q.includes('clinic')) {
      if (!nextAppointment) {
        return {
          text: `You currently have no upcoming doctor appointments scheduled. You can add one under the Appointments section.`,
        };
      }
      return {
        text: `Your next scheduled appointment is:\n\n• **${nextAppointment.title}** with **${nextAppointment.doctorName}**\n• **Date & Time:** ${nextAppointment.date} at ${nextAppointment.time}\n• **Location:** ${nextAppointment.location}\n• **Notes:** ${nextAppointment.notes || 'No special prep notes'}\n\nAn automated reminder is configured for 24 hours prior to your visit.`,
        references: [
          {
            type: 'Appointment',
            summary: `${nextAppointment.doctorName} on ${nextAppointment.date}`,
          },
        ],
      };
    }

    // 4. Hydration status
    if (q.includes('water') || q.includes('hydration') || q.includes('drink') || q.includes('fluid')) {
      return {
        text: `Here is your current hydration summary for today:\n\n• **Logged Today:** ${todayWaterTotalMl} ml\n• **Personal Goal:** ${todayWaterGoalMl} ml\n• **Progress:** ${todayWaterPercentage}% completed\n• **Remaining:** ${Math.max(0, todayWaterGoalMl - todayWaterTotalMl)} ml\n\nYou can quickly log more water anytime from your dashboard or the Hydration tab.`,
        references: [
          {
            type: 'Hydration',
            summary: `${todayWaterTotalMl}/${todayWaterGoalMl} ml logged`,
          },
        ],
      };
    }

    // 5. Reminders pending
    if (q.includes('reminder') || q.includes('alert') || q.includes('pending')) {
      const pending = reminders.filter(r => r.status === 'Pending');
      if (pending.length === 0) {
        return {
          text: `You have completed all your smart reminders for today! Great job staying on top of your preventive routine.`,
        };
      }
      const list = pending
        .map(r => `• **${r.name}** (${r.category}) — Scheduled for **${r.time}** [${r.frequency}]`)
        .join('\n');
      return {
        text: `You have **${pending.length} pending reminder${pending.length === 1 ? '' : 's'}**:\n\n${list}`,
        references: [
          {
            type: 'Smart Reminders',
            summary: `${pending.length} pending items remaining`,
          },
        ],
      };
    }

    // 6. Medical records
    if (q.includes('record') || q.includes('report') || q.includes('document') || q.includes('lab') || q.includes('prescription')) {
      if (medicalRecords.length === 0) {
        return {
          text: `You haven't uploaded any medical records yet. You can store PDF lab results and prescriptions securely under the Medical Records section.`,
        };
      }
      const list = medicalRecords
        .slice(0, 5)
        .map(
          rec => `• **${rec.fileName}** (${rec.category}) — Uploaded ${rec.uploadDate}`
        )
        .join('\n');
      return {
        text: `Here are your recent archived health documents:\n\n${list}\n\nAll records are stored privately and can be previewed or downloaded anytime.`,
        references: [
          {
            type: 'Medical Records',
            summary: `${medicalRecords.length} documents archived`,
          },
        ],
      };
    }

    // 7. Routine activity summary
    if (q.includes('summar') || q.includes('routine') || q.includes('activity') || q.includes('history')) {
      const recent = timeline.slice(0, 5);
      const list = recent
        .map(t => `• **${t.time}** — ${t.title}: ${t.description}`)
        .join('\n');
      return {
        text: `Here is a summary of your recent routine activities:\n\n${list}\n\nOverall, your routine consistency is strong today!`,
        references: [
          {
            type: 'Timeline',
            summary: `${timeline.length} total events logged`,
          },
        ],
      };
    }

    // Fallback general guidance
    return {
      text: `I understand you're asking about "${query}".\n\nI can help you review your specific application data, including:\n• Today's medicine schedule\n• Water intake progress\n• Upcoming appointments\n• Pending reminders\n• Archived health records\n\nTry clicking one of the suggested prompt pills below!`,
    };
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulated short response delay for realistic chatbot feel
    setTimeout(() => {
      const res = generateResponse(text);
      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: res.text,
        timestamp: 'Just now',
        dataReferences: res.references,
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto flex flex-col h-[calc(100vh-140px)]">
      {/* Header & Disclaimers */}
      <div className="flex-shrink-0 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] flex items-center justify-center"
                 style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
              <Bot className="w-5 h-5 text-[#0EA5A4]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#1F2937]">MedTwin AI Assistant</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                  Demo AI Engine
                </span>
              </div>
              <p className="text-sm text-[#6B7280]">
                Queries your personal application data, routines, and reminders.
              </p>
            </div>
          </div>

          <button
            onClick={() => setMessages(initialMessages)}
            className="flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#1F2937] p-2 rounded-xl hover:bg-[#F3F4F6] transition-all cursor-pointer"
            title="Reset Chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-medium">Clear Chat</span>
          </button>
        </div>

        {/* Safety Warning */}
        <div className="rounded-xl p-3 flex items-center gap-2.5 bg-[#FFFBEB] border border-[#FDE68A]">
          <ShieldAlert className="w-4 h-4 flex-shrink-0 text-[#92400E]" />
          <span className="text-xs text-[#92400E] leading-snug">
            <strong>Safety Boundaries:</strong> MedTwin AI does not diagnose diseases, prescribe medication, or provide emergency care.
          </span>
        </div>
      </div>

      {/* Chat Messages Body */}
      <div
        className="flex-1 overflow-y-auto rounded-2xl p-4 space-y-4 bg-[#F8FAFC] border border-[#E5E7EB]"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06) inset' }}
      >
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-[#0EA5A4] text-white'
                  : 'bg-[#F0FDFA] border border-[#99F6E4]'
              }`}
            >
              {msg.sender === 'user'
                ? <User className="w-4 h-4" />
                : <Bot className="w-4 h-4 text-[#0EA5A4]" />
              }
            </div>

            {/* Bubble */}
            <div
              className={`max-w-xl rounded-2xl p-4 text-xs space-y-2.5 ${
                msg.sender === 'user'
                  ? 'bg-[#0EA5A4] text-white font-medium rounded-tr-sm'
                  : 'bg-white border border-[#E5E7EB] text-[#1F2937] rounded-tl-sm shadow-sm'
              }`}
              style={msg.sender === 'assistant'
                ? { boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }
                : {}}
            >
              <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

              {/* Data Reference pills */}
              {msg.dataReferences && msg.dataReferences.length > 0 && (
                <div className="pt-2.5 space-y-1.5 border-t border-[#F3F4F6]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF] block">
                    Grounded in App Data:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.dataReferences.map((ref, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]"
                      >
                        <Sparkles className="w-3 h-3" />
                        <strong>{ref.type}:</strong> {ref.summary}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Suggested quick prompt pills */}
              {msg.suggestedPrompts && (
                <div className="pt-2.5 space-y-1.5 border-t border-[#F3F4F6]">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF] block">
                    Quick Sample Questions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(prompt)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer text-left bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] hover:bg-[#CCFBF1]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-[#0EA5A4]" />
            </div>
            <div className="p-3 rounded-2xl rounded-tl-sm bg-white border border-[#E5E7EB] flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#0EA5A4] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#0EA5A4] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#0EA5A4] animate-bounce [animation-delay:0.4s]" />
              <span className="ml-1 text-xs font-medium text-[#6B7280]">Checking your health data...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSend();
        }}
        className="flex-shrink-0 flex items-center gap-2 rounded-2xl p-2 bg-white border border-[#E5E7EB]"
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)' }}
      >
        <input
          type="text"
          placeholder="Ask MedTwin AI about your medicines, water, appointments..."
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          className="flex-1 px-4 py-2.5 text-sm text-[#1F2937] placeholder-[#9CA3AF] focus:outline-none bg-transparent"
        />

        <button
          type="submit"
          disabled={!inputText.trim()}
          className="px-4 py-2.5 bg-[#0EA5A4] hover:bg-[#0D9488] disabled:opacity-40 text-white rounded-xl text-xs font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ask</span>
        </button>
      </form>
    </div>
  );
};
