export const procurementServiceName = "入札ねこ";
const procurementAction = `${procurementServiceName}｜官公庁のIT入札情報`;

export const serviceCopy = {
  en: {
    title: "Services I offer.",
    description: "Find project opportunities and support for your technical decisions.",
    procurement: {
      label: "Procurement information",
      subtitle: "Public IT opportunities in Japan",
      description: "Explore IT procurement notices from government agencies, local authorities, and public institutions. Filter by region, agency, or keyword.",
      action: procurementAction,
    },
    advisory: {
      label: "Technical advice",
      subtitle: "Work through your next technical decision.",
      description: "Debugging, architecture, infrastructure, and career development. Ongoing support or a focused conversation about your next step.",
      action: "Explore technical advice",
    },
  },
  ja: {
    title: "提供しているサービス。",
    description: "案件探しと、技術の判断を支えるサービスです。",
    procurement: {
      label: "調達情報サービス",
      subtitle: "日本の公共IT調達を探す",
      description: "国・自治体・公共機関のIT調達公告を集約。地域・機関・キーワードで、関連する案件を探せます。",
      action: procurementAction,
    },
    advisory: {
      label: "技術相談サービス",
      subtitle: "技術の判断を、一緒に。",
      description: "デバッグ、設計、インフラ、キャリア。継続的な相談や個別面談を通して、課題と次の一歩を整理します。",
      action: "技術相談の詳細を見る",
    },
  },
  zh: {
    title: "我提供的服务。",
    description: "找到项目机会，也为技术判断找到支持。",
    procurement: {
      label: "采购信息服务",
      subtitle: "日本公共 IT 采购检索",
      description: "汇集政府、自治体与公共机构的 IT 采购公告，按地区、机构和关键词找到相关项目。",
      action: procurementAction,
    },
    advisory: {
      label: "技术咨询服务",
      subtitle: "一起判断方向，解决技术问题。",
      description: "Debug、架构、Infra 与职业发展。通过持续咨询或一次面谈，把问题和下一步讲清楚。",
      action: "了解咨询服务",
    },
  },
} as const;
