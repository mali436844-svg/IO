import { ClientProofStory } from "../data/clientProofs";

interface ChatProofCardProps {
  story: ClientProofStory;
  expanded?: boolean;
}

export function ChatProofCard({ story, expanded = false }: ChatProofCardProps) {
  const isWA = story.platform === "whatsapp";
  const visibleMessages = expanded ? story.messages : story.messages.slice(0, 3);

  if (isWA) {
    return (
      <div className="rounded-2xl overflow-hidden border border-[#D4CEC3] shadow-sm flex flex-col bg-[#EFEAE2]">
        {/* Authentic WhatsApp Top Bar */}
        <div className="bg-[#075E54] text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="bi bi-arrow-left text-[14px] opacity-85 shrink-0" />
            <img
              src={story.avatar}
              alt={story.clientName}
              className="w-8 h-8 rounded-full object-cover object-top border border-white/30 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-[12.5px] font-bold leading-tight truncate flex items-center gap-1">
                <span>{story.clientName}</span>
              </div>
              <div className="text-[10px] text-emerald-100/90 leading-tight truncate" dir="ltr">
                {story.handleOrPhone} · {story.dateLabel}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-white/90 text-[13px] shrink-0">
            <i className="bi bi-telephone" />
            <i className="bi bi-three-dots-vertical" />
          </div>
        </div>

        {/* Authentic WhatsApp Message Bubbles */}
        <div
          className={`p-3 space-y-2.5 flex-1 ${expanded ? "min-h-[280px]" : "min-h-[224px]"}`}
          style={{
            backgroundColor: "#EFEAE2",
            backgroundImage: "radial-gradient(rgba(17,27,33,0.055) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          <div className="text-center">
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-white/90 text-[#54656F] text-[9.5px] font-medium shadow-xs">
              WhatsApp · {story.dateLabel}
            </span>
          </div>

          {visibleMessages.map((msg, idx) => {
            const isAli = msg.from === "ali";
            return (
              <div
                key={idx}
                className={`flex flex-col ${isAli ? "items-end" : "items-start"}`}
              >
                <div
                  dir={msg.dir || "ltr"}
                  className={`relative max-w-[88%] rounded-xl px-3 py-2 text-[12px] leading-[1.5] shadow-[0_1px_1px_rgba(11,20,26,0.12)] ${
                    isAli
                      ? "bg-[#D9FDD3] text-[#111B21] rounded-tr-xs"
                      : "bg-white text-[#111B21] rounded-tl-xs"
                  } ${msg.dir === "rtl" ? "font-arabic text-right" : ""}`}
                >
                  <p className="mb-0.5">{msg.text}</p>
                  <div className="flex items-center justify-end gap-1 text-[9.5px] text-[#667781] font-mono leading-none mt-1" dir="ltr">
                    <span>{msg.time}</span>
                    {isAli && (
                      <i className="bi bi-check2-all text-[#53BDEB] text-[12px] leading-none" />
                    )}
                  </div>
                  {msg.reaction && (
                    <span className="absolute -bottom-2.5 end-2 bg-white border border-slate-200 rounded-full px-1.5 py-0 text-[11px] leading-4 shadow-xs">
                      {msg.reaction}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Subtle Input Look */}
        <div className="bg-[#F0F2F5] px-2.5 py-2 flex items-center gap-2 border-t border-black/5">
          <div className="flex-1 bg-white rounded-full px-3 py-1 text-[10.5px] text-[#8696A0]">
            Verified WhatsApp feedback
          </div>
          <div className="w-6 h-6 rounded-full bg-[#00A884] text-white flex items-center justify-center text-[10px]">
            <i className="bi bi-whatsapp" />
          </div>
        </div>
      </div>
    );
  }

  // Authentic Instagram DM Proof Card
  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm flex flex-col bg-white">
      {/* Authentic Instagram DM Header */}
      <div className="bg-white border-b border-[#EFEFEF] px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <i className="bi bi-chevron-left text-[14px] text-[#0F172A] shrink-0" />
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shrink-0">
            <img
              src={story.avatar}
              alt={story.clientName}
              className="w-7 h-7 rounded-full object-cover object-top border-[1.5px] border-white"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[12.5px] font-bold text-[#0F172A] leading-tight truncate flex items-center gap-1">
              <span>{story.clientName}</span>
              <i className="bi bi-patch-check-fill text-[#0095F6] text-[11px]" />
            </div>
            <div className="text-[10px] text-[#737373] leading-tight truncate" dir="ltr">
              {story.handleOrPhone}
            </div>
          </div>
        </div>
        <i className="bi bi-instagram text-[15px] text-[#DD2A7B] shrink-0" />
      </div>

      {/* Authentic Instagram Messages */}
      <div className={`p-3 space-y-2.5 flex-1 bg-white ${expanded ? "min-h-[280px]" : "min-h-[224px]"}`}>
        <div className="text-center">
          <span className="text-[9.5px] text-[#8E8E8E] font-medium">
            Instagram Direct · {story.dateLabel}
          </span>
        </div>

        {visibleMessages.map((msg, idx) => {
          const isAli = msg.from === "ali";
          return (
            <div
              key={idx}
              className={`flex items-end gap-1.5 ${isAli ? "justify-end" : "justify-start"}`}
            >
              {!isAli && (
                <img
                  src={story.avatar}
                  alt=""
                  className="w-5 h-5 rounded-full object-cover object-top shrink-0 mb-0.5"
                />
              )}
              <div
                dir={msg.dir || "ltr"}
                className={`relative max-w-[82%] rounded-[18px] px-3 py-2 text-[12px] leading-[1.48] ${
                  isAli
                    ? "text-white"
                    : "bg-[#EFEFEF] text-[#0F172A]"
                } ${msg.dir === "rtl" ? "font-arabic text-right" : ""}`}
                style={
                  isAli
                    ? { background: "linear-gradient(135deg, #5B51D8 0%, #C13584 65%, #E1306C 100%)" }
                    : undefined
                }
              >
                <p>{msg.text}</p>
                {msg.reaction && (
                  <span className="absolute -bottom-2.5 end-2 bg-white border border-slate-200 rounded-full px-1.5 py-0 text-[10.5px] leading-4 shadow-xs">
                    {msg.reaction}
                  </span>
                )}
              </div>
            </div>
          );
        })}

        <div className="text-end text-[9.5px] text-[#8E8E8E] pt-1">
          Seen · {story.messages[visibleMessages.length - 1]?.time}
        </div>
      </div>

      {/* Bottom Instagram Input Bar */}
      <div className="px-3 py-2 bg-white border-t border-[#F1F5F9]">
        <div className="w-full rounded-full border border-[#DBDBDB] px-3 py-1 flex items-center justify-between text-[10.5px] text-[#8E8E8E]">
          <span>Verified Instagram DM</span>
          <i className="bi bi-heart-fill text-[#ED4956] text-[10px]" />
        </div>
      </div>
    </div>
  );
}
