export type Comment = {
  commentID: string;
  comment: string;
  commenter: {
    name: string;
    profile: string;
  };
  commentTime: string;
  timeStamp?: string;
};

export type CommentState = {
    comments: Comment[];
    timeStamp: string;
    setTimeStamp: (timeStamp: string) => void;
    addComment: (comment: Comment) => void;
    removeComment: (commentID: string) => void;
}