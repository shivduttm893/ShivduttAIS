
export interface ProfileData {
    title: string;
    pseSpoc: string;
    privateSectorOverview: string;
    additionalResults: string;
    plannedActivities: string;
    history: HistoryLog[];
}

export interface HistoryLog {
    id: string;
    date: string;
    user: string;
}
