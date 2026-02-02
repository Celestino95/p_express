$(document).ready(function(){

    
    $(".div_cadastro").html(`
        
             <div class="container py-4">

                 
                    <!-- Formulário -->
                    <form class="container" style="margin-top: 60px;">

                        <!-- Nome -->
                        <div class="mb-3">
                        <label class="form-label">Nome completo</label>
                        <input type="text" class="form-control input-custom" placeholder="Ex: João Manuel">
                        </div>

                        <!-- Telefone -->
                        <div class="mb-3">
                        <label class="form-label">Telefone</label>
                        <input type="tel" class="form-control input-custom" placeholder="Ex: 9xx xxx xxx">
                        </div>

                         <!-- IBAN -->
                        <div class="mb-3">
                        <label class="form-label">IBAN</label>
                        <input type="text" class="form-control input-custom" placeholder="IBAN">
                        </div>

                        <!-- Documento -->
                        <div class="mb-3">
                        <label class="form-label">Carregar BI</label>
                        <input type="file" class="form-control" placeholder="Bilhete de Identidade">
                        </div>

                        <div class="mb-3">
                        <label class="form-label">Carregar Cartão de credito</label>
                        <input type="file" class="form-control " placeholder="Cartão de credito">
                        </div>

                        <div class="mt-2 d-grid gap-3">

                                <!-- Impressão digital -->
                                <button class="btn border rounded-4 shadow-sm text-start p-2 d-flex align-items-center gap-3" type="button">
                                     <div class="icon-box d-flex align-items-center justify-content-center">
                                          <i class="bi bi-fingerprint fs-3"
                                                style="color: var(--brand-color)"></i>
                                     </div>
                                     <span class="fw-medium flex-grow-1">
                                          Ler impressão digital
                                     </span>
                                </button>

                                <!-- PIN -->
                                <button class="btn border rounded-4 shadow-sm text-start p-2 d-flex align-items-center gap-3" type="button" data-bs-toggle="modal" data-bs-target="#modalPin">
                                     <div class="icon-box d-flex align-items-center justify-content-center">
                                          <i class="bi bi-shield-lock fs-3"
                                                style="color: var(--brand-color)"></i>
                                      </div>
                                      <span class="fw-medium flex-grow-1">
                                          Criar PIN
                                      </span>
                               </button>
                        </div><br>
                       

                        <!-- Botão -->
                        <button type="button"
                        class="btn w-100 text-white fw-bold btn-lg "
                        style="background:#f04b23">
                        Cadastrar
                        </button>

                    </form>
                    
               </div>


               <!--Modal Pin-->
               <div class="modal fade" id="modalPin" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div class="modal-dialog modal-fullscreen modal-dialog-centered">
                        <div class="modal-content">
                        <div class="modal-header">
                            <h1 class="modal-title fs-5" id="exampleModalLabel"></h1>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body container text-center justify-content-center align-items-center">

                                  <div class="" style="margin-top:110px">

                                    <h4 class="fw-bold mb-1" style="color:#f04b23">PontoExpress</h4>
                                        <small class="text-muted">Digite o seu PIN</small>

                                        <!-- PIN dots -->
                                        <div class="d-flex justify-content-center gap-3 my-4">
                                        <div class="pin-dot"></div>
                                        <div class="pin-dot"></div>
                                        <div class="pin-dot"></div>
                                        <div class="pin-dot"></div>
                                        </div>

                                        <div class="row g-2">
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="1">1</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="2">2</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="3">3</button></div>

                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="4">4</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="5">5</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="6">6</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="7">7</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="8">8</button></div>
                                            <div class="col-4"><button class="btn btn-outline-dark w-100 key-btn" data-key="9">9</button></div>

                                            <div class="col-4">
                                            <button class="btn btn-outline-secondary w-100 key-btn" data-action="clear">⌫</button>
                                            </div>
                                            <div class="col-4">
                                            <button class="btn btn-outline-dark w-100 key-btn" data-key="0">0</button>
                                            </div>
                                            
                                        </div>
                                </div>
                                    
                        </div>
                        
                        </div>
                    </div>
             </div>
   
        
        `)


})