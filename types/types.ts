export type Comment = {
    commentID: string;
    comment: string;
    commenter: {
        name: string;
        profile: string;
    };
    commentTime: string;
    timeStamp?: string;
    drawingPath?: Path[] | undefined;
};

export type CommentState = {
    comments: Comment[];
    timeStamp: string;
    setTimeStamp: (timeStamp: string) => void;
    addComment: (comment: Comment) => void;
    removeComment: (commentID: string) => void;
}
export type Path = {
    color: string;
    points: string;
};


export type DrawingState = {
    isCanvasDisplayed: boolean;
    isShowCanvasFromCommentCard: boolean;
    paths: Path[];
    currentPath: string;
    selectedColor: string;
    setColor: (c: string) => void;
    addPoint: (x: number, y: number) => void;
    endPath: () => void;
    reset: () => void;
    setCanvasDisplayed: (displayed: boolean) => void;
    setIsShowCanvasFromCommentCard: (show:boolean) => void;
    setPaths: (newPaths: Path[]) => void;
};