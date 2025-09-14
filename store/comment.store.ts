import { CommentState } from '@/types/types';
import { create } from 'zustand';

const useCommentStore = create<CommentState>((set, get) => ({
    comments: [],
    timeStamp: "0:00:00:00",
    addComment: (comment) => set((state) => ({ comments: [comment, ...state.comments,] })),
    removeComment: (commentID) => set((state) => ({ comments: state.comments.filter(comment => comment.commentID !== commentID) })),
    setTimeStamp: (timeStamp) => set({ timeStamp }),


}))

export default useCommentStore;

