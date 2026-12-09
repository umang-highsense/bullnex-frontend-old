import EcommerceMetrics from "../../components/ecommerce/EcommerceMetrics";
import PageMeta from "../../components/common/PageMeta";
import StatisticsChart from "../../components/ecommerce/StatisticsChart";
import YourBalance from "../../components/ecommerce/YourBalance";
import TradesPage from "../../components/ecommerce/TradesPage";

export default function Home() {
  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | Bullnex - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6 ">
        <div className="col-span-12 space-y-6 xl:col-span-8">
          <EcommerceMetrics />
          <StatisticsChart />
        </div>
        <div className="col-span-12 space-y-6 xl:col-span-4">
          <YourBalance />
        </div>
        <div className="col-span-12 space-y-6 xl:col-span-12">
          <TradesPage />
        </div>
      </div>
    </>
  );
}
