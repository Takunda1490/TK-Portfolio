import {
  FaCode,
  FaPencilRuler,
  FaCodeBranch,
  FaMobile,
  FaBolt,
  FaServer,
  FaFileImage,
  FaMicrophone,
  FaDatabase,
} from "react-icons/fa";

const SERVICE_ICON_MAP = {
  code: FaCode,
  design: FaPencilRuler,
  api: FaCodeBranch,
  mobile: FaMobile,
  performance: FaBolt,
  deployment: FaServer,
  poster: FaFileImage,
  audio: FaMicrophone,
  database: FaDatabase,
};

export default function ServiceCard({ service }) {
  const Icon = SERVICE_ICON_MAP[service.icon] || FaCode;
  return (
    <article className="service-card">
      <div className="service-icon">
        <Icon size={24} />
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">
        {service.description || "No description provided."}
      </p>
    </article>
  );
}
