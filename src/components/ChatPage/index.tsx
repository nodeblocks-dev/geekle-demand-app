import {type api} from '@basaldev/blocks-frontend-sdk';
import {} from '@nodeblocks/frontend-chat-block';
export type ChatPageProps = {
  topics: api.TopicResponse[];
};

export const ChatPage = ({topics}: ChatPageProps) => {
  console.log(topics);
  return <div></div>;
};
