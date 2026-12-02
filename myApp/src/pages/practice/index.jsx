import BannerController from "../../components/BannerController";
import Counter from "../../components/counter";

import PageWrapper from "../../components/pageWrapper";
import UserForm from "../../components/userForm";
import UsersList from "../../components/userlist";

const PracticePage = () => {
  return (
    <PageWrapper>
      <h1>Welcome to React JS</h1>
      <UsersList />
      <Counter />
      <UserForm />
      <BannerController />
    </PageWrapper>
  );
};

export default PracticePage;
