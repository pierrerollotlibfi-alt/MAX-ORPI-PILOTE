import { useState } from "react";

export default function Login({ onLogin }) {
  var [email,   setEmail]   = useState("");
  var [pwd,     setPwd]     = useState("");
  var [error,   setError]   = useState("");
  var [loading, setLoading] = useState(false);

  function submit() {
    if (!email.trim()) { setError("Saisissez votre email"); return; }
    if (!pwd)          { setError("Saisissez votre mot de passe"); return; }
    setLoading(true); setError("");
    setTimeout(function() {
      var err = onLogin(email.trim(), pwd);
      if (err) { setError(err); setLoading(false); }
    }, 200);
  }

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#1D3557 0%,#2a4a7a 50%,#E63946 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,fontFamily:"var(--font)"}}>
      <div style={{background:"#fff",borderRadius:22,padding:"40px 34px",width:"100%",maxWidth:400,boxShadow:"0 40px 100px rgba(0,0,0,0.25)"}}>

        {/* Logo */}
        <div style={{display:"flex",justifyContent:"center",marginBottom:24}}>
          <div style={{background:"#E63946",borderRadius:14,padding:"12px 26px"}}>
            <div style={{color:"#fff",fontWeight:900,fontSize:18,letterSpacing:1}}>{"ORPI"}</div>
            <div style={{color:"rgba(255,255,255,0.7)",fontSize:9,letterSpacing:3}}>{"DÉCLIC IMMO"}</div>
          </div>
        </div>

        <h1 style={{textAlign:"center",fontSize:19,fontWeight:800,color:"#1D3557",marginBottom:4}}>{"Pilotage Commercial"}</h1>
        <p style={{textAlign:"center",color:"#94A3B8",fontSize:12,marginBottom:24}}>{"ORPI Pro Amiens"}</p>

        {error && (
          <div style={{background:"#FEF2F2",border:"1px solid #FECACA",borderRadius:10,padding:"10px 14px",marginBottom:16,fontSize:13,color:"#DC2626",fontWeight:600}}>
            {"⚠️ "+error}
          </div>
        )}

        <div className="form-group" style={{marginBottom:14}}>
          <label className="form-label">{"Email"}</label>
          <input type="email" className="form-input"
            placeholder="votre@email.fr"
            value={email}
            onChange={function(e){setEmail(e.target.value);setError("");}}
            onKeyDown={function(e){if(e.key==="Enter")submit();}}
            autoComplete="email" autoFocus/>
        </div>

        <div className="form-group" style={{marginBottom:24}}>
          <label className="form-label">{"Mot de passe"}</label>
          <input type="password" className="form-input"
            placeholder="••••••••"
            value={pwd}
            onChange={function(e){setPwd(e.target.value);setError("");}}
            onKeyDown={function(e){if(e.key==="Enter")submit();}}
            autoComplete="current-password"/>
        </div>

        <button className="btn btn-primary"
          style={{width:"100%",padding:14,fontSize:15,justifyContent:"center",boxShadow:"0 4px 16px rgba(230,57,70,0.3)"}}
          onClick={submit} disabled={loading}>
          {loading ? "Connexion…" : "Se connecter →"}
        </button>

        <div style={{marginTop:20,background:"#F8FAFC",borderRadius:10,padding:"12px 14px",fontSize:12,color:"#64748B",border:"1px solid #E2E8F0"}}>
          <div style={{fontWeight:700,color:"#334155",marginBottom:6}}>{"🔑 Première connexion ?"}</div>
          <div>{"Votre manager vous a communiqué un mot de passe temporaire. Utilisez-le pour vous connecter."}</div>
        </div>

      </div>
    </div>
  );
}
