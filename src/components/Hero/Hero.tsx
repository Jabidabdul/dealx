import { motion } from "framer-motion";
import CTAButton from "../CTAButton";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #000000 100%)",
        }}
      />

      {/* Animated Background Elements */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <motion.div
          style={{
            position: "absolute",
            top: "25%",
            right: "-25%",
            width: "800px",
            height: "800px",
            borderRadius: "50%",
            background: "rgba(220, 38, 38, 0.1)",
            filter: "blur(120px)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            bottom: "-25%",
            left: "-25%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "rgba(239, 68, 68, 0.05)",
            filter: "blur(100px)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.02,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      <div
        style={{
          position: "relative",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "40px 24px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "48px",
            alignItems: "center",
          }}
          className="lg:grid-cols-2 lg:gap-20"
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ textAlign: "center" }}
            className="lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                borderRadius: "9999px",
                marginBottom: "32px",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: "#ef4444",
                  borderRadius: "50%",
                  animation: "pulse 2s infinite",
                }}
              />
              <span
                style={{ fontSize: "14px", color: "rgba(255, 255, 255, 0.7)" }}
              >
                Premium Car Rental Service
              </span>
            </motion.div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
                fontWeight: "bold",
                color: "white",
                lineHeight: 1.1,
                marginBottom: "24px",
              }}
            >
              Rent Your{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Dream Car
              </span>{" "}
              Today
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "rgba(255, 255, 255, 0.6)",
                marginBottom: "40px",
                maxWidth: "540px",
                margin: "0 auto 40px",
                lineHeight: 1.7,
              }}
              className="lg:mx-0"
            >
              Experience luxury and performance with our premium fleet.{" "}
              <span
                style={{ color: "rgba(255, 255, 255, 0.8)", fontWeight: "500" }}
              >
                Affordable. Reliable. Anytime.
              </span>
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                justifyContent: "center",
              }}
              className="sm:flex-row lg:justify-start"
            >
              <CTAButton text="Rent Now" size="lg" />
              <CTAButton
                text="View Fleet"
                variant="outline"
                size="lg"
                message="I'd like to see your available cars."
              />
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "32px",
                marginTop: "64px",
                paddingTop: "32px",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {[
                { value: "500+", label: "Premium Cars" },
                { value: "10K+", label: "Happy Clients" },
                { value: "24/7", label: "Support" },
              ].map((stat, index) => (
                <div
                  key={index}
                  style={{ textAlign: "center" }}
                  className="lg:text-left"
                >
                  <div
                    style={{
                      fontSize: "clamp(1.5rem, 4vw, 2rem)",
                      fontWeight: "bold",
                      color: "white",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      color: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Car Image */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            style={{ position: "relative" }}
          >
            {/* Glow Effect */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(90deg, rgba(220, 38, 38, 0.2) 0%, transparent 100%)",
                borderRadius: "50%",
                filter: "blur(80px)",
                transform: "scale(1.1)",
              }}
            />

            {/* Car Image */}
            <motion.img
              src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80"
              alt="Premium Car"
              style={{
                position: "relative",
                width: "100%",
                height: "auto",
                objectFit: "contain",
                filter: "drop-shadow(0 25px 50px rgba(0, 0, 0, 0.5))",
              }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="glass"
              style={{
                position: "absolute",
                bottom: "-16px",
                left: "32px",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "16px" }}
              >
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background:
                      "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg
                    style={{ width: "24px", height: "24px", color: "white" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <div
                    style={{
                      color: "rgba(255, 255, 255, 0.6)",
                      fontSize: "14px",
                    }}
                  >
                    Starting from
                  </div>
                  <div
                    style={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "20px",
                    }}
                  >
                    $49
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "normal",
                        color: "rgba(255, 255, 255, 0.6)",
                      }}
                    >
                      /day
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              color: "rgba(255, 255, 255, 0.4)",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "24px",
              height: "40px",
              border: "2px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "9999px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <motion.div
              style={{
                width: "6px",
                height: "12px",
                backgroundColor: "rgba(255, 255, 255, 0.6)",
                borderRadius: "9999px",
                marginTop: "8px",
              }}
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.div> */}
    </section>
  );
};

export default Hero;
