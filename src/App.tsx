import "./App.css";
import {
  Toolbar,
  Typography,
  Container,
  Box,
  Avatar,
  ThemeProvider,
} from "@mui/material";
import { theme } from "./theme/theme";
import Navbar from "./components/Navbar";
import { EntryList, EntryWithDetails } from "./components/EntryList";
import { SectionHeader } from "./components/SectionHeader";

import profileImage from "./assets/profile_image.jpg";

const musicSectionEntries: EntryWithDetails[] = [
  {
    title: "『Absolute 5』 混声四部合唱 編曲",
    url: "https://www.youtube.com/watch?v=hnnOJyHWBQI",
    details: [
      "超時空合唱団レザナンス",
      "- 2026/8/2（日） 副次的文化系合唱祭2026～唱宴～ Day2",
      "- 2026/10/25（日） 愛知サブカル合唱祭"
    ],
  },
  {
    title: "『LIFE IS LIKE A VOYAGE』 混声四部合唱 編曲",
    url: "https://www.youtube.com/watch?v=8bduDR8q1Qo",
    details: [
      "スタァ歌劇団 Théâtre du Planisphère",
      "- 2026/6/21（日） GirlsLoveFestival 47 アフターステージ",
      "- 2026/8/23（日） 副次的文化系合唱祭2026～唱宴～ Day3",
      '- 2026/11/7（土） 単独公演#2 "Étoile Binaire"'
    ],
  },
  {
    title: "『Songbird』 四声アカペラ編曲",
    url: "https://www.youtube.com/watch?v=Pn-FDsp57Ng",
    details: [
      "アンサンブル愛鳥会",
    ],
  },
  {
    title: "『一度だけの恋なら』 混声四部合唱 編曲",
    url: "https://www.youtube.com/watch?v=kqBeo_ahCrg",
    details: [
      "超時空合唱団レザナンス",
      "- 2026/3/28（土） べたつきフェス サラサラの部"
    ],
  },
  {
    title: "『マクロス』 混声四部合唱 編曲",
    url: "https://www.youtube.com/watch?v=PsqGF2wT03Y",
    details: [
      "超時空合唱団レザナンス",
      "- 2025/8/31（日） 副次的文化系合唱祭2025〜大盤振舞〜 Day3",
      "- 2026/3/28（土） べたつきフェス サラサラの部"
    ],
  },
  {
    title: "『約束タワー』 混声四部合唱 編曲",
    url: null,
    details: [
      "スタァ歌劇団 Théâtre du Planisphère",
      "- 2024/8/18（日） 副次的文化系合唱祭2024～大宴会～ Day1",
      "- 2024/9/1（日） 副次的文化系合唱祭2024～大宴会～ Day3",
      '- 2024/12/1（日） 単独公演#1 "Le Premier Ciel"',
      "- 2025/5/24（土） 鈴木智士生誕40周年記念演奏会 ジャンニフェス2025 等",
    ],
  },
  {
    title: "『わがままハイウェイ』 混声四部合唱 共同編曲",
    url: null,
    details: [
      "スタァ歌劇団 Théâtre du Planisphère",
      '- 2024/12/1（日） 単独公演#1 "Le Premier Ciel"',
    ],
  },
];

const appearanceSectionEntries: EntryWithDetails[] = [
  {
    title: "副次的文化系合唱祭2026～唱宴～ Day2"+
      " - 超時空合唱団レザナンス (2026/8)",
    url: null,
    details: null
  },
  {
    title: "副次的文化系合唱祭2026～唱宴～ Day2"+
      " - スタァ歌劇団 Théâtre du Planisphère (2026/8)",
    url: null,
    details: null
  },
  {
    title: "べたつきフェス サラサラの部 - 超時空合唱団レザナンス (2026/3)",
    url: null,
    details: null
  },
  {
    title: "べたつきフェス ベタベタの部 - ？？？ (2026/3)",
    url: null,
    details: null
  },
  {
    title: "副次的文化系合唱祭2025～大盤振舞～ Day3"+
      " - 超時空合唱団レザナンス (2025/8)",
    url: "https://www.youtube.com/watch?v=DS1Jhpv7xiE",
    details: null
  },
  {
    title: "副次的文化系合唱祭2025～大盤振舞～ Day3"+
      " - スタァ歌劇団 Théâtre du Planisphère (2025/8)",
    url: "https://www.youtube.com/watch?v=TTFTILNdD1Y",
    details: null
  },
  {
    title: "副次的文化系合唱祭2025～大盤振舞～ Day1"+
      " - スタァ歌劇団 Théâtre du Planisphère (2025/8)",
    url: "https://www.youtube.com/watch?v=aA3VJhCQR8k",
    details: null
  },
  {
    title: "ジャンニフェス2025　鈴木智士生誕40周年記念演奏会 - スタァ歌劇団 Théâtre du Planisphère, 合同合唱ステージ (2025/5)",
    url: "https://youtu.be/w8FbWsRND2A?si=xi9vKm2HXqpylcvP",
    details: null,
  },
  {
    title:
      "スタァ歌劇団 Théâtre du Planisphère" +
      ' 単独公演#1 "Le Premier Ciel"' +
      " (2024/12)",
    url: "https://posfie.com/@Lyon0807/p/gGKSfDP",
    details: [],
  },
  {
    title:
      "副次的文化系合唱祭2024～大宴会～ Day1, Day3" +
      " - スタァ歌劇団 Théâtre du Planisphère (2024/8, 9)",
    url: "https://www.youtube.com/watch?v=SFdrBAJ1Z0g",
    details: null,
  },
  {
    title: "imasjazz 4th Live - imasjazzファンク部 (2024/7)",
    url: "https://x.com/imasjazz/status/1804122320006713617",
    details: null,
  },
];

const engineeringSectionEntries: EntryWithDetails[] = [
  {
    title: "PCにGPIOを生やして遊ぼう (2025/2)",
    url: "https://nor-isio.hateblo.jp/archive/2025/02/12",
    details: null,
  },
  {
    title: "スマブラ自動録画システム (2024/3 〜 2024/4)",
    url: "https://x.com/skb_apos/status/1823272210699837603",
    details: null,
  },
  {
    title: "トランジスタアンプ製作 (2023/12 〜 2024/2)",
    url: "https://x.com/skb_apos/status/1753621582583640435",
    details: null,
  },
  {
    title: "加湿器湿度フィードバック制御 (2022/1)",
    url: "https://nor-isio.hateblo.jp/entry/2022/01/15/115652",
    details: null,
  },
];

const otherSectionEntries: EntryWithDetails[] = [
  {
    title: "京王線沿線ウォーク (2021/4 〜 2021/5)",
    url: "https://nor-isio.hateblo.jp/entry/2021/04/30/220039",
    details: null,
  },
];

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Navbar />
      {/* ツールバーの高さ分のスペースを確保 */}
      <Toolbar />

      <Container maxWidth="sm" sx={{ mt: 4 }}>
        {/* プロフィールセクション */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 6,
          }}
        >
          <Avatar
            src={profileImage}
            alt="プロフィール画像"
            sx={{
              width: 300,
              height: 300,
              mb: 3,
            }}
          />
          <Typography variant="h4" gutterBottom>
            さかべ
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            skb_apos / norisio
          </Typography>
        </Box>

        {/* 音楽セクション */}
        <Box sx={{ mb: 6 }}>
          <SectionHeader title="合唱編曲" />
          <EntryList entries={musicSectionEntries} />
        </Box>

        {/* 音楽出演セクション */}
        <Box sx={{ mb: 6 }}>
          <SectionHeader title="出演"/>
          <EntryList entries={appearanceSectionEntries} />
        </Box>

        {/* 技術セクション */}
        <Box sx={{ mb: 6 }}>
          <SectionHeader title="工学系の遊び" />
          <EntryList entries={engineeringSectionEntries} />
        </Box>

        {/* その他セクション */}
        <Box sx={{ mb: 6 }}>
          <SectionHeader title="その他" />
          <EntryList entries={otherSectionEntries} />
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default App;
