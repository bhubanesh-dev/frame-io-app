export type Comment = {
  commentID: string;
  comment: string;
  commenter: {
    name: string;
    profile: string;
  };
  commentTime: string;
  timeStamp?: string;
  isHighlighted?: boolean;
};