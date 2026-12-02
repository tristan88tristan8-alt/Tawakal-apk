import { motion } from 'motion/react';

interface TopicAnimatedBackdropProps {
  topicId: number;
  variant?: 'card' | 'stage';
}

function getTopicAtmosphere(topicId: number) {
  switch (topicId) {
    case 1:
      return {
        gradient: 'from-[#FFF6E5]/85 via-[#F7DFBE]/70 to-[#EBC490]/88',
        beamColor: 'rgba(255, 224, 148, 0.42)',
        orbA: '#F59E0B',
        orbB: '#D97706',
        imgPosition: 'object-[25%_45%]'
      };
    case 2:
      return {
        gradient: 'from-[#ECF8F5]/85 via-[#CDEAE4]/70 to-[#AEDCD4]/88',
        beamColor: 'rgba(245, 214, 138, 0.36)',
        orbA: '#0D7A72',
        orbB: '#E5B94C',
        imgPosition: 'object-[50%_20%]'
      };
    case 3:
      return {
        gradient: 'from-[#EAF6FA]/85 via-[#C4E4EE]/70 to-[#9ED2E3]/88',
        beamColor: 'rgba(186, 230, 253, 0.45)',
        orbA: '#0284C7',
        orbB: '#0D7A72',
        imgPosition: 'object-[75%_35%]'
      };
    case 4:
      return {
        gradient: 'from-[#F6F9E8]/85 via-[#E4EDC2]/70 to-[#CEDEA0]/88',
        beamColor: 'rgba(253, 230, 138, 0.48)',
        orbA: '#65A30D',
        orbB: '#EAB308',
        imgPosition: 'object-[35%_55%]'
      };
    case 5:
      return {
        gradient: 'from-[#F4F0FA]/85 via-[#E1D8F0]/70 to-[#CABCE3]/88',
        beamColor: 'rgba(255, 237, 213, 0.42)',
        orbA: '#7C3AED',
        orbB: '#F59E0B',
        imgPosition: 'object-center'
      };
    case 6:
      return {
        gradient: 'from-[#EFF8E4]/85 via-[#D9EAB8]/70 to-[#C0DC90]/88',
        beamColor: 'rgba(254, 240, 138, 0.44)',
        orbA: '#16A34A',
        orbB: '#EAB308',
        imgPosition: 'object-[68%_22%]'
      };
    case 7:
    default:
      return {
        gradient: 'from-[#FDF2EA]/85 via-[#F4DDD0]/70 to-[#E7C2AD]/88',
        beamColor: 'rgba(253, 213, 177, 0.45)',
        orbA: '#B45309',
        orbB: '#0D7A72',
        imgPosition: 'object-[45%_65%]'
      };
  }
}

export function TopicAnimatedBackdrop({
  topicId,
  variant = 'stage'
}: TopicAnimatedBackdropProps) {
  const theme = getTopicAtmosphere(topicId);
  const isStage = variant === 'stage';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Slowly breathing photographic classroom backdrop (Ken Burns parallax) */}
      <motion.img
        src="/assets/aistudio/IMG-20261202-WA0000_f3221435.jpg"
        alt=""
        referrerPolicy="no-referrer"
        animate={{
          scale: isStage ? [1.04, 1.12, 1.04] : [1.02, 1.09, 1.02],
          x: isStage ? [-10, 10, -10] : [-4, 4, -4],
          y: isStage ? [-6, 6, -6] : [-3, 3, -3]
        }}
        transition={{
          duration: isStage ? 18 : 14,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        className={`w-full h-full object-cover ${theme.imgPosition} ${
          isStage ? 'opacity-42' : 'opacity-28'
        }`}
      />

      {/* 2. Atmospheric gradient glaze matching the material's color palette */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`} />

      {/* 3. Sweeping realistic diagonal sunlight shafts */}
      <motion.div
        animate={{
          x: ['-18%', '14%', '-18%'],
          opacity: [0.35, 0.72, 0.35]
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          background: `linear-gradient(115deg, transparent 22%, ${theme.beamColor} 48%, transparent 74%)`
        }}
        className="absolute -inset-y-10 -inset-x-1/4 blur-xl"
      />

      {/* 4. Topic-specific moving geometric / natural light details */}
      {isStage && (
        <>
          <motion.div
            animate={{
              y: [0, -18, 0],
              x: [0, 12, 0],
              scale: [0.95, 1.08, 0.95]
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: theme.orbA }}
            className="absolute -top-10 right-10 w-44 h-44 rounded-full opacity-15 blur-2xl"
          />
          <motion.div
            animate={{
              y: [0, 14, 0],
              x: [0, -14, 0],
              scale: [1, 1.12, 1]
            }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ backgroundColor: theme.orbB }}
            className="absolute -bottom-12 left-12 w-48 h-48 rounded-full opacity-15 blur-2xl"
          />

          {/* Subtle slowly rotating Islamic 8-point starlight motif */}
          <motion.svg
            viewBox="0 0 120 120"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            className="absolute right-4 top-4 w-32 h-32 opacity-15"
          >
            <rect
              x="25"
              y="25"
              width="70"
              height="70"
              rx="4"
              fill="none"
              stroke={theme.orbA}
              strokeWidth="2"
            />
            <rect
              x="25"
              y="25"
              width="70"
              height="70"
              rx="4"
              fill="none"
              stroke={theme.orbB}
              strokeWidth="2"
              transform="rotate(45 60 60)"
            />
          </motion.svg>

          {/* Drifting warm sunlit dust motes */}
          {[
            { left: '16%', top: '68%', size: 6, dur: 5.5 },
            { left: '38%', top: '76%', size: 5, dur: 6.8 },
            { left: '62%', top: '72%', size: 7, dur: 6.2 },
            { left: '84%', top: '65%', size: 5, dur: 5.2 }
          ].map((mote, i) => (
            <motion.span
              key={i}
              animate={{
                y: [0, -34, 0],
                opacity: [0.15, 0.65, 0.15]
              }}
              transition={{
                duration: mote.dur,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.6
              }}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                backgroundColor: '#FFFBEB'
              }}
              className="absolute rounded-full shadow-[0_0_8px_rgba(255,251,235,0.9)]"
            />
          ))}
        </>
      )}
    </div>
  );
}
